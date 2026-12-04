<script setup lang="ts">
import { computed, nextTick, reactive, ref } from "vue";
import { contactFormConfig } from "@/config/contactForm";
import { cvDownloadName, cvUrl, profile } from "@/data/profile";
import { vReveal } from "@/directives/reveal";
import {
  sendContactMessage,
  validateContactMessage,
  type ContactErrors,
  type ContactField,
  type ContactMessage,
  type SendResult,
} from "@/services/contactForm";

// Perfiles externos: solo se muestran los que tienen una URL verificada.
const externalProfiles = computed(() =>
  [
    { label: "GitHub", url: profile.githubUrl },
    { label: "LinkedIn", url: profile.linkedinUrl },
  ].filter(
    (externalProfile): externalProfile is { label: string; url: string } =>
      Boolean(externalProfile.url),
  ),
);

const { limits } = contactFormConfig;

const values = reactive<ContactMessage>({
  email: "",
  subject: "",
  message: "",
});
const errors = ref<ContactErrors>({});
/** Casilla trampa (honeypot) de Web3Forms: oculta, una persona nunca la marca. */
const botcheck = ref(false);

type Status = "idle" | "sending" | "success" | "error";
const status = ref<Status>("idle");
const failure = ref<Exclude<SendResult, { ok: true }>["reason"] | null>(null);
const isSending = computed(() => status.value === "sending");

const fieldElements: Partial<
  Record<ContactField, HTMLInputElement | HTMLTextAreaElement>
> = {};
const fieldOrder: ContactField[] = ["email", "subject", "message"];

/** Tras el primer intento de envío, cada campo con error se revisa mientras se corrige. */
function revalidate(field: ContactField) {
  // Al empezar un mensaje nuevo, el aviso de «enviado» deja de tener sentido.
  if (status.value === "success") status.value = "idle";
  if (!errors.value[field]) return;
  const fieldError = validateContactMessage(values)[field];
  errors.value = { ...errors.value, [field]: fieldError };
}

const failureText = computed(() => {
  switch (failure.value) {
    case "rate-limit":
      return "Se han enviado varios mensajes seguidos. Espera un rato y vuelve a intentarlo.";
    case "network":
      return "No se ha podido conectar. Revisa tu conexión y vuelve a intentarlo.";
    default:
      return "No se ha podido enviar el mensaje. Vuelve a intentarlo dentro de un momento.";
  }
});

async function handleSubmit() {
  // Evita envíos duplicados mientras hay una petición en curso.
  if (isSending.value) return;

  const validation = validateContactMessage(values);
  errors.value = validation;
  const firstInvalid = fieldOrder.find((field) => validation[field]);
  if (firstInvalid) {
    status.value = "idle";
    await nextTick();
    fieldElements[firstInvalid]?.focus();
    return;
  }

  status.value = "sending";
  failure.value = null;
  const result = await sendContactMessage(values, botcheck.value);

  if (result.ok) {
    // Solo se vacía cuando el servicio ha confirmado que acepta el mensaje.
    values.email = "";
    values.subject = "";
    values.message = "";
    errors.value = {};
    status.value = "success";
  } else {
    // Si falla, lo escrito se conserva para reintentar.
    failure.value = result.reason;
    status.value = "error";
  }
}

function describedBy(field: ContactField): string | undefined {
  return errors.value[field] ? `contact-${field}-error` : undefined;
}
</script>

<template>
  <section
    id="contacto"
    class="contact page-container"
    aria-labelledby="contact-title"
  >
    <div v-reveal class="contact__intro">
      <h2 id="contact-title" class="section-heading">¿Hablamos?</h2>

      <ul class="contact__links">
        <li v-if="profile.email">
          <a
            class="contact__email text-link"
            :href="`mailto:${profile.email}`"
            >{{ profile.email }}</a
          >
        </li>
        <li
          v-for="externalProfile in externalProfiles"
          :key="externalProfile.label"
        >
          <a
            class="text-link"
            :href="externalProfile.url"
            target="_blank"
            rel="noopener"
          >
            {{ externalProfile.label }}
            <span class="link-arrow" aria-hidden="true">↗</span>
            <span class="visually-hidden">(se abre en una pestaña nueva)</span>
          </a>
        </li>
        <li v-if="cvUrl">
          <a class="text-link" :href="cvUrl" :download="cvDownloadName">
            Descargar CV <span class="visually-hidden">(PDF)</span>
          </a>
        </li>
      </ul>
    </div>

    <!-- `novalidate`: los errores se muestran junto a cada campo con texto propio. -->
    <form
      v-reveal
      class="contact__form"
      aria-label="Enviar un mensaje"
      novalidate
      @submit.prevent="handleSubmit"
    >
      <div class="contact__row">
        <div class="field">
          <label class="field__label" for="contact-email">Email</label>
          <input
            id="contact-email"
            :ref="
              (element) => (fieldElements.email = element as HTMLInputElement)
            "
            v-model="values.email"
            class="field__control"
            type="email"
            name="email"
            autocomplete="email"
            inputmode="email"
            spellcheck="false"
            required
            :maxlength="limits.email"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="describedBy('email')"
            @input="revalidate('email')"
          />
          <p v-if="errors.email" id="contact-email-error" class="field__error">
            {{ errors.email }}
          </p>
        </div>

        <div class="field">
          <label class="field__label" for="contact-subject">Asunto</label>
          <input
            id="contact-subject"
            :ref="
              (element) => (fieldElements.subject = element as HTMLInputElement)
            "
            v-model="values.subject"
            class="field__control"
            type="text"
            name="subject"
            autocomplete="off"
            required
            :maxlength="limits.subject"
            :aria-invalid="Boolean(errors.subject)"
            :aria-describedby="describedBy('subject')"
            @input="revalidate('subject')"
          />
          <p
            v-if="errors.subject"
            id="contact-subject-error"
            class="field__error"
          >
            {{ errors.subject }}
          </p>
        </div>
      </div>

      <div class="field">
        <label class="field__label" for="contact-message">Mensaje</label>

        <textarea
          id="contact-message"
          :ref="
            (element) =>
              (fieldElements.message = element as HTMLTextAreaElement)
          "
          v-model="values.message"
          class="field__control field__control--message"
          name="message"
          rows="4"
          required
          :maxlength="limits.message"
          :aria-invalid="Boolean(errors.message)"
          :aria-describedby="describedBy('message')"
          @input="revalidate('message')"
        ></textarea>
        <p
          v-if="errors.message"
          id="contact-message-error"
          class="field__error"
        >
          {{ errors.message }}
        </p>
      </div>

      <!-- Honeypot de Web3Forms: oculto para personas y lectores de pantalla. -->
      <input
        v-model="botcheck"
        class="contact__botcheck"
        type="checkbox"
        name="botcheck"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      />

      <div class="contact__submit">
        <button
          type="submit"
          class="action-link action-link--primary contact__button"
          :aria-disabled="isSending"
        >
          {{ isSending ? "Enviando…" : "Enviar mensaje" }}
        </button>

        <!-- Estados anunciados: «enviando» y «enviado» con cortesía; el error, al momento. -->
        <p class="contact__status" role="status" aria-live="polite">
          <template v-if="status === 'sending'">Enviando mensaje…</template>
          <template v-else-if="status === 'success'"
            >Mensaje enviado. Gracias por escribir.</template
          >
        </p>
      </div>
      <p v-if="status === 'error'" class="contact__failure" role="alert">
        {{ failureText }}
        <template v-if="profile.email">
          También puedes escribirme a
          <a class="text-link" :href="`mailto:${profile.email}`">{{
            profile.email
          }}</a
          >.
        </template>
      </p>
    </form>
  </section>
</template>

<style scoped lang="scss">

// Cierre: título y alternativas a la izquierda, formulario a la derecha. En móvil, apilado.
.contact {
  display: grid;
  gap: var(--space-6);
  padding-bottom: var(--space-section);

  @media (min-width: 48rem) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: start;
    column-gap: var(--rail-gap);
  }
}

.contact__intro {
  display: grid;
  gap: var(--space-3);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-5);
  font-weight: 500;

  // Desde tableta, una alternativa por línea bajo el título.
  @media (min-width: 48rem) {
    flex-direction: column;
    align-items: flex-start;
  }

  a {
    display: inline-block;
    padding-block: var(--space-2);
  }
}

.contact__email {
  // Las direcciones largas pueden partirse en pantallas muy estrechas.
  overflow-wrap: anywhere;
}

.contact__form {
  display: grid;
  gap: var(--space-4);
}

// Email y asunto comparten fila cuando hay sitio.
.contact__row {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 40rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.field {
  display: grid;
  gap: var(--space-1);
  align-content: start;
}

.field__label {
  font-size: var(--text-label);
  font-weight: 500;
}

// Campos claros con borde fino; el foco engrosa el borde en tinta y añade el anillo común.
.field__control {
  width: 100%;
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-medium);
  background: var(--color-field);
  color: var(--color-text);
  font: inherit;
  line-height: 1.5;

  transition:
    border-color var(--duration-short) ease,
    box-shadow var(--duration-short) ease;

  &:hover {
    border-color: var(--color-text-secondary);
  }

  &:focus {
    border-color: var(--color-text);
    box-shadow: inset 0 0 0 1px var(--color-text);
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid var(--color-text);
    outline-offset: 2px;
  }

  &[aria-invalid="true"] {
    border-color: var(--color-error);
  }

  // Altura moderada (algo menor en móvil) y ampliable en vertical.
  &--message {
    min-height: 7rem;
    max-height: 24rem;
    resize: none;

    @media (min-width: 48rem) {
      min-height: 8.5rem;
    }
  }
}

.field__error {
  color: var(--color-error);
  font-size: var(--text-small);
  font-weight: 500;
}

.contact__botcheck {
  display: none;
}

.contact__submit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-4);
}

.contact__button {
  cursor: pointer;

  &[aria-disabled="true"] {
    cursor: progress;
    opacity: 0.7;
  }
}

.contact__status {
  color: var(--color-text-secondary);
  font-size: var(--text-label);
}

.contact__failure {
  color: var(--color-error);
  font-size: var(--text-label);
  font-weight: 500;

  a {
    color: var(--color-text);
  }
}
</style>
