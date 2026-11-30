<script setup>
defineProps({ ui: { type: Object, required: true } })
</script>

<template>
  <section class="lb-cta">
    <div class="lb-cta-glow"></div>
    <h2>{{ ui.cta.title }}</h2>
    <p>{{ ui.cta.desc }}</p>
    <router-link to="/register" class="lb-btn">{{ ui.cta.button }} →</router-link>
    <span class="lb-cta-note">{{ ui.cta.note }}</span>
  </section>
  <footer class="lb-footer">
    <span>© 2026 LeadDistro</span>
    <nav>
      <a href="/landing">{{ ui.footer.home }}</a>
      <a href="/privacy">{{ ui.footer.privacy }}</a>
      <a href="/terms">{{ ui.footer.terms }}</a>
      <a href="/refund">{{ ui.footer.refund }}</a>
    </nav>
  </footer>
</template>
