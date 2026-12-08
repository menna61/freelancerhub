<script setup>
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import Badge from './Badge.vue';
const { className, activity = "12 min ago", clientName = "Medilink", contact = "Sara Kim", email = "sara@medilink.co", initials = "MK", projects = "3 projects", showActive = true, showPending = false, value = "$18,400" } = defineProps(['className', 'activity', 'clientName', 'contact', 'email', 'initials', 'projects', 'showActive', 'showPending', 'value']);
</script>

<template>
  <div :class="className || &quot;bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative w-[1121px]&quot;" data-node-id="284:257" data-name="Clients / Directory row">
    <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[224px]" data-node-id="284:258" data-name="Client">
      <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="284:259" data-name="Initials tile">
        <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="284:260">{{ initials }}</p>
      </div>
      <div class="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="284:261" data-name="Identity">
        <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="284:262">{{ clientName }}</p>
        <Badge v-if="showActive" class-name="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex gap-[var(--spacing-8,8px)] h-[24px] items-center px-[var(--spacing-8,8px)] py-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" label="Active" tone="Success" />
        <div v-if="showPending" class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex gap-[var(--spacing-8,8px)] h-[24px] items-center px-[var(--spacing-8,8px)] py-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="284:265" data-name="Badge">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--accent-secondary,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I284:265;18:218">Pending</p>
        </div>
      </div>
    </div>
    <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] w-[240px] whitespace-nowrap" data-node-id="284:267" data-name="Primary contact">
      <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="284:268">{{ contact }}</p>
      <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="284:269">{{ email }}</p>
    </div>
    <div class="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[138px]" data-node-id="284:270" data-name="Projects">
      <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-start overflow-clip px-[10px] py-[5px] relative rounded-[8px] shrink-0" data-node-id="284:271" data-name="Project count">
        <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="284:272">{{ projects }}</p>
      </div>
    </div>
    <div class="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[145px]" data-node-id="284:273" data-name="Total value">
      <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="284:274">{{ value }}</p>
    </div>
    <div class="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[157px]" data-node-id="284:275" data-name="Last activity">
      <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="284:276">{{ activity }}</p>
    </div>
    <div class="content-stretch flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="284:277" data-name="Client actions">
      <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
    </div>
  </div>
</template>
