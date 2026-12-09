<script setup lang="ts">
import { Loader2 } from '@lucide/vue'
import { profile } from '~/data/profile'
import { socialLinks } from '~/data/social'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'

const { form, errors, status, submit, resetStatus } = useContactForm()
</script>

<template>
  <section id="contact" class="section-padding border-t border-border/60">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Contact"
        title="Have a project in mind?"
        description="Reach out with a few details about your idea. This form validates on the frontend only until you connect an API endpoint."
      />

      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <RevealOnScroll>
          <div class="space-y-6 rounded-xl border border-border bg-card/50 p-6">
            <div>
              <p class="text-sm font-medium text-muted-foreground">
                Email
              </p>
              <a :href="`mailto:${profile.email}`" class="mt-1 inline-block text-lg font-semibold text-foreground hover:text-primary">
                {{ profile.email }}
              </a>
            </div>
            <div class="space-y-3">
              <p class="text-sm font-medium text-muted-foreground">
                Social
              </p>
              <ul class="space-y-2">
                <li v-for="link in socialLinks" :key="link.label">
                  <a
                    :href="link.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
                  >
                    <Icon :name="link.icon" class="size-4" />
                    {{ link.label }}
                  </a>
                </li>
              </ul>
            </div>
            <p class="text-sm leading-relaxed text-muted-foreground">
              API placeholder: connect <code class="rounded bg-muted px-1.5 py-0.5 text-xs">POST /api/contact</code> in
              <code class="rounded bg-muted px-1.5 py-0.5 text-xs">useContactForm.ts</code> when your backend is ready.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="100">
          <form
            class="rounded-xl border border-border bg-card/60 p-6 sm:p-8"
            novalidate
            @submit.prevent="submit"
            @input="resetStatus"
          >
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="space-y-2 sm:col-span-1">
                <Label for="name">Name</Label>
                <Input
                  id="name"
                  v-model="form.name"
                  name="name"
                  autocomplete="name"
                  :aria-invalid="!!errors.name"
                />
                <p v-if="errors.name" class="text-xs text-red-400">
                  {{ errors.name }}
                </p>
              </div>
              <div class="space-y-2 sm:col-span-1">
                <Label for="email">Email</Label>
                <Input
                  id="email"
                  v-model="form.email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  :aria-invalid="!!errors.email"
                />
                <p v-if="errors.email" class="text-xs text-red-400">
                  {{ errors.email }}
                </p>
              </div>
              <div class="space-y-2 sm:col-span-2">
                <Label for="subject">Subject</Label>
                <Input
                  id="subject"
                  v-model="form.subject"
                  name="subject"
                  :aria-invalid="!!errors.subject"
                />
                <p v-if="errors.subject" class="text-xs text-red-400">
                  {{ errors.subject }}
                </p>
              </div>
              <div class="space-y-2 sm:col-span-2">
                <Label for="message">Message</Label>
                <Textarea
                  id="message"
                  v-model="form.message"
                  name="message"
                  :aria-invalid="!!errors.message"
                />
                <p v-if="errors.message" class="text-xs text-red-400">
                  {{ errors.message }}
                </p>
              </div>
            </div>

            <div class="mt-6 space-y-3">
              <Button
                type="submit"
                class="w-full sm:w-auto"
                :disabled="status === 'loading'"
              >
                <Loader2 v-if="status === 'loading'" class="size-4 animate-spin" />
                {{ status === 'loading' ? 'Sending…' : 'Send message' }}
              </Button>
              <p
                v-if="status === 'success'"
                class="text-sm text-success"
                role="status"
              >
                Thanks — your message was validated locally. Hook up the API endpoint to deliver it.
              </p>
              <p
                v-if="status === 'error'"
                class="text-sm text-red-400"
                role="alert"
              >
                Something went wrong. Please try again later.
              </p>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>