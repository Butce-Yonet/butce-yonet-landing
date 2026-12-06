<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();
</script>

<template>
  <footer class="pt-16 pb-8 border-t" :style="{ borderColor: 'var(--border)' }">
    <div class="container-x">
      <div class="grid gap-10 grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr] mb-12">
        <div class="col-span-2 md:col-span-1">
          <BrandLogo />
          <p class="text-[14px] mt-4 leading-[1.6] max-w-[300px] muted">{{ t.footer.tagline }}</p>
          <p class="inline-flex items-center gap-1.5 text-[12.5px] mt-4 subtle">
            <AppIcon name="lock" :size="13" />{{ t.footer.secure }}
          </p>
        </div>

        <div>
          <h5 class="text-[13px] font-semibold mb-3.5">{{ t.footer.product }}</h5>
          <a v-for="x in t.footer.links_product" :key="x.h" :href="x.h"
            class="block text-[14px] py-1.5 muted hover:text-[color:var(--text)]">{{ x.l }}</a>
        </div>

        <div>
          <h5 class="text-[13px] font-semibold mb-3.5">{{ t.footer.account }}</h5>
          <a :href="dashboardUrl" class="block text-[14px] py-1.5 muted hover:text-[color:var(--text)]">{{ t.footer.login }}</a>
          <a :href="dashboardUrl" class="block text-[14px] py-1.5 muted hover:text-[color:var(--text)]">{{ t.footer.register }}</a>
        </div>
      </div>

      <div class="pt-6 border-t text-[13px] subtle" :style="{ borderColor: 'var(--border)' }">
        {{ t.footer.rights }}
      </div>
    </div>
  </footer>
</template>
