<template>
  <section class="contact-band" aria-labelledby="contact-title">
    <div class="site-shell portfolio-section contact-layout">
      <div class="section-heading">
        <h2 id="contact-title">Let’s talk</h2>
        <p>Tell me about the role you’re hiring for or the product you’re building.</p>
        <div class="portfolio-actions">
          <a class="portfolio-button portfolio-button-primary" :href="'mailto:' + profile.email">
            Email me <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
          </a>
          <a class="portfolio-button" :href="calendlyUrl || profile.linkedin">
            {{ calendlyUrl ? 'Book a call' : 'LinkedIn' }} <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
          </a>
        </div>
      </div>

      <form class="inquiry-form" aria-label="Project inquiry" @submit.prevent="sendEmail">
        <div class="inquiry-field">
          <label for="name">Your name</label>
          <input id="name" v-model="name" type="text" autocomplete="name" required />
        </div>
        <div class="inquiry-field">
          <label for="email">Your email</label>
          <input id="email" v-model="email" type="email" autocomplete="email" required />
        </div>
        <div class="inquiry-field">
          <label for="subject">Subject</label>
          <input id="subject" v-model="subject" type="text" required />
        </div>
        <div class="inquiry-field">
          <label for="message">Message</label>
          <textarea id="message" v-model="message" rows="4" maxlength="1200"
            aria-describedby="char-counter" required />
          <p id="char-counter" class="char-counter">{{ message.length }}/1200 characters</p>
        </div>
        <input v-model="website" type="text" class="u-sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <p v-if="statusMessage" :class="['inquiry-status', statusType]" role="status">{{ statusMessage }}</p>
        <button class="portfolio-button portfolio-button-primary" type="submit" :disabled="isSending">
          {{ isSending ? 'Sending…' : 'Send message' }} <i class="mdi mdi-arrow-right" aria-hidden="true" />
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRuntimeConfig } from '#app'
import { profile } from '~/data/portfolio'

// Rendered only when NUXT_PUBLIC_CALENDLY_URL is set — no dead booking button.
const calendlyUrl = useRuntimeConfig().public.calendlyUrl

const name = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const website = ref('')
const isSending = ref(false)
const statusMessage = ref('')
const statusType = ref('')

async function sendEmail() {
    if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
        statusType.value = 'error'
        statusMessage.value = 'Please fill in all fields.'
        return
    }

    isSending.value = true
    statusMessage.value = ''

    try {
        await $fetch('/api/feedback', {
            method: 'POST',
            body: {
                name: name.value,
                email: email.value,
                subject: subject.value,
                message: message.value,
                website: website.value,
            },
        })

        name.value = ''
        email.value = ''
        subject.value = ''
        message.value = ''
        website.value = ''
        statusType.value = 'success'
        statusMessage.value = 'Message sent successfully. Thank you.'
    } catch (error) {
        statusType.value = 'error'
        statusMessage.value = error?.data?.statusMessage || 'Could not send your message. Please try again.'
    } finally {
        isSending.value = false
    }
}
</script>

<style scoped>
.inquiry-form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: start;
    gap: 16px 12px;
    padding: clamp(16px, 3vw, 28px);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    background: var(--bg);
}

.inquiry-form > :nth-child(n + 3) {
    grid-column: 1 / -1;
}

.inquiry-field label {
    display: block;
    margin-bottom: 5px;
    color: var(--text);
    font-size: 0.88rem;
    font-weight: 600;
}

.inquiry-field input,
.inquiry-field textarea {
    display: block;
    width: 100%;
    min-height: 44px;
    padding: 10px 12px;
    border: 1px solid var(--border-control);
    border-radius: var(--radius-sm);
    background: var(--bg-elev);
    color: var(--text);
}

.inquiry-field textarea {
    resize: vertical;
}

.char-counter {
    margin-top: 4px;
    color: var(--text-subtle);
    font-size: 0.8rem;
    text-align: right;
}

.inquiry-status.success {
    color: var(--up);
}

.inquiry-status.error {
    color: var(--down);
}

.inquiry-form button {
    justify-self: start;
}

.inquiry-form button:disabled {
    opacity: 0.65;
    cursor: wait;
}

@media (max-width: 420px) {
    .inquiry-form {
        grid-template-columns: minmax(0, 1fr);
    }
}
</style>
