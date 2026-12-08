<script setup>
import TablesPaginationFooter from './TablesPaginationFooter.vue';
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import IconFileText from './IconFileText.vue';
import SearchInput from './SearchInput.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/0be05807-04bd-40e8-a787-644d4f30df9e.png';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/a345d90d-0819-4f3b-b7b2-263a434ee0b8.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/cb8d123f-b47c-4552-853f-a54b491e1f74.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/74b06a28-0369-4ac6-8ce4-42efb7658e28.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/4c526f34-7b24-4495-bd70-a04501fab140.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/faaa2de5-9846-450a-bd5d-e7bfb011ed3c.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/cb68a938-0bac-48ed-b916-c6cd4072c1d1.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/5b8ce894-14c1-4965-bb3a-05936478d262.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/08ea56d0-97a9-4b1d-b038-afe2a386339f.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/44b65d96-1744-4405-9938-1a8552d807e8.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/8799ac05-ac3a-4a7f-aca5-51e857786d32.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/816ffac1-96e2-4d57-be62-1dc0dac1cbe9.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/7c2cc5f9-49b0-4abb-90c4-76cccac1d2a9.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/b007ba43-771b-4ce7-bb9e-a1522c84a643.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/5d3a3aed-41a2-460e-b4db-7c02821b9bcc.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/5ba10f9e-f2a1-4652-9838-dc55e595671b.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/673e955d-6eb4-46f4-98a6-5c3fe40e6f6f.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/93fc7dcd-486c-4c0d-aca1-9472a43ef2f3.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/d8b524d3-d7e6-411c-ad62-3fe537add00a.svg';
const imgIcon3 = import.meta.env.BASE_URL + 'assets/27944d28-4a0c-4e54-9e4b-cb508dcd17da.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/1244203a-c0bb-4251-8c60-a0ede32cd822.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/74feb37e-fd85-4ed7-a0db-c65be070dbb6.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/a96d4f64-421b-4872-8711-b38ce02b31ab.svg';
const imgGlyph18 = import.meta.env.BASE_URL + 'assets/771da8f9-7476-407b-aa4a-77b1f07dc9d3.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="311:2807" data-name="Invoices">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="311:2808" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I311:2808;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I311:2808;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I311:2808;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I311:2808;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I311:2808;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I311:2808;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2808;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I311:2808;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I311:2808;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I311:2808;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I311:2808;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2808;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I311:2808;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I311:2808;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I311:2808;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2808;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I311:2808;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I311:2808;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2808;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I311:2808;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I311:2808;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I311:2808;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I311:2808;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I311:2808;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:2808;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:2808;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I311:2808;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="311:2851" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="311:2852" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I311:2852;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:2852;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I311:2852;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;78:1092;20:139">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;78:1101;20:139">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;221:771;20:139">Calendar</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1119;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;78:1119;20:137;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;78:1119;20:139">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;78:1129;20:139">Messages</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;78:1135;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;78:1135;20:149;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I311:2852;78:1135;20:151">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I311:2852;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I311:2852;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I311:2852;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2852;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2852;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:2852;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I311:2852;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I311:2852;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I311:2852;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I311:2852;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I311:2852;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I311:2852;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I311:2852;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I311:2852;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I311:2852;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I311:2852;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I311:2852;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I311:2852;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I311:2852;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I311:2852;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I311:2852;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative self-stretch" data-node-id="311:2937" data-name="Invoices content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="311:2938" data-name="Invoices header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="311:2939" data-name="Page title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="311:2940">Invoices</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="311:2941">Track payments, see what’s overdue, and follow up with clients.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="311:2942" data-name="New invoice">
            <div class="relative shrink-0 size-[20px]" data-node-id="I311:2942;14:6" data-name="Icon">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon3" />
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I311:2942;14:8">New invoice</p>
          </div>
        </div>
        <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="311:2948" data-name="Invoice totals">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="311:2949" data-name="Total invoiced">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I311:2949;284:284" data-name="Metric overview">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I311:2949;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2949;284:286" data-name="Icon/CreditCard">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2949;284:286;51:1033" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:2949;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I311:2949;284:293">Total invoiced</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I311:2949;284:294">$12,400</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:2949;284:295">6 invoices</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="311:2962" data-name="Paid">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I311:2962;284:284" data-name="Metric overview">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I311:2962;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2962;284:286" data-name="Icon/CheckCircle">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2962;284:286;51:1006" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:2962;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I311:2962;284:293">Paid</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I311:2962;284:294">$7,500</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:2962;284:295">2 invoices paid</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="311:2975" data-name="Pending">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I311:2975;284:284" data-name="Metric overview">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I311:2975;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2975;284:286" data-name="Icon/Clock">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2975;284:286;51:843" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:2975;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I311:2975;284:293">Pending</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I311:2975;284:294">$3,550</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:2975;284:295">3 invoices awaiting payment</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="311:2988" data-name="Overdue">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I311:2988;284:284" data-name="Metric overview">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I311:2988;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I311:2988;284:286" data-name="Icon/AlertTriangle">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I311:2988;284:286;51:1019" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph18" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:2988;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I311:2988;284:293">Overdue</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I311:2988;284:294">$1,350</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--error-600,#dc2626)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:2988;284:295">1 invoice past due</p>
          </div>
        </div>
        <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative rounded-[16px] w-full" data-node-id="311:3001" data-name="Invoice table">
          <div class="content-stretch flex h-[72px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="311:3002" data-name="Invoice toolbar">
            <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px] whitespace-nowrap" data-node-id="311:3003">Invoice history</p>
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="311:3004" data-name="Invoice filters and search">
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-[235px]" value="Search invoices…" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[var(--radius-small,8px)] shrink-0" data-node-id="311:3012" data-name="Payment status filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="311:3013" data-name="All invoices">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3014">All invoices</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="311:3015" data-name="Paid">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3016">Paid</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="311:3017" data-name="Pending">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3018">Pending</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="311:3019" data-name="Overdue">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3020">Overdue</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[12px] h-[42px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="311:3021" data-name="Column headings">
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[242px]" data-node-id="311:3022" data-name="Invoice">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3023">Invoice</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[154px]" data-node-id="311:3024" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3025">Client</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[128px]" data-node-id="311:3026" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3027">Issued</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[128px]" data-node-id="311:3028" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3029">Due date</p>
            </div>
            <div class="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="311:3030" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3031">Amount</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="311:3032" data-name="Status">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3033">Status</p>
            </div>
            <div class="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="311:3034" data-name="Actions">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="311:3035">Actions</p>
            </div>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3036" data-name="INV-006">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3036;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3036;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3036;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3036;310:2808">INV-006</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3036;310:2809">Brand Identity System</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3036;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3036;310:2811">Aura Studio</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3036;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3036;310:2813">Nov 4</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3036;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--error-600,#dc2626)] whitespace-nowrap" data-node-id="I311:3036;310:2815">Nov 18</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3036;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3036;310:2817">$1,350</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3036;310:2818" data-name="Status">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3036;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--error-600,#dc2626)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3036;310:2820">Overdue</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3036;310:2821" data-name="Actions">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center overflow-clip px-[6px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="I311:3036;310:2822" data-name="Send reminder">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3036;310:2823">Remind</p>
              </div>
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3068" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3069" data-name="INV-005">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3069;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3069;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3069;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3069;310:2808">INV-005</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3069;310:2809">Medilink Website Redesign</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3069;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3069;310:2811">Medilink</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3069;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3069;310:2813">Nov 18</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3069;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3069;310:2815">Dec 2</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3069;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3069;310:2817">$2,000</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3069;310:2818" data-name="Status">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3069;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--secondary-700,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3069;310:2820">Pending</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3069;310:2821" data-name="Actions">
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3101" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3102" data-name="INV-004">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3102;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3102;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3102;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3102;310:2808">INV-004</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3102;310:2809">Mobile App UI Design</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3102;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3102;310:2811">Lumino Tech</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3102;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3102;310:2813">Nov 20</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3102;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3102;310:2815">Dec 4</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3102;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3102;310:2817">$950</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3102;310:2818" data-name="Status">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3102;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--secondary-700,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3102;310:2820">Pending</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3102;310:2821" data-name="Actions">
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3134" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3135" data-name="INV-003">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3135;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3135;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3135;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3135;310:2808">INV-003</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3135;310:2809">Rejuvera Landing Page</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3135;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3135;310:2811">Rejuvera</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3135;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3135;310:2813">Nov 22</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3135;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3135;310:2815">Dec 6</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3135;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3135;310:2817">$600</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3135;310:2818" data-name="Status">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3135;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--secondary-700,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3135;310:2820">Pending</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3135;310:2821" data-name="Actions">
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3167" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3168" data-name="INV-002">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3168;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3168;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3168;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3168;310:2808">INV-002</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3168;310:2809">Medilink Website Redesign</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3168;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3168;310:2811">Medilink</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3168;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3168;310:2813">Sep 14</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3168;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3168;310:2815">Sep 28</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3168;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3168;310:2817">$4,500</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3168;310:2818" data-name="Status">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3168;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3168;310:2820">Paid</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3168;310:2821" data-name="Actions">
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3200" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[75px] items-center px-[20px] relative shrink-0 w-full" data-node-id="311:3201" data-name="INV-001">
            <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[242px]" data-node-id="I311:3201;310:2798" data-name="Invoice">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[36px]" data-node-id="I311:3201;310:2799" data-name="Invoice tile">
                <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I311:3201;310:2807" data-name="Invoice details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I311:3201;310:2808">INV-001</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I311:3201;310:2809">Mobile App UI Design</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[154px]" data-node-id="I311:3201;310:2810" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3201;310:2811">Lumino Tech</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3201;310:2812" data-name="Issued">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3201;310:2813">Oct 1</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[128px]" data-node-id="I311:3201;310:2814" data-name="Due date">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I311:3201;310:2815">Oct 15</p>
            </div>
            <div class="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[120px]" data-node-id="I311:3201;310:2816" data-name="Amount">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I311:3201;310:2817">$3,000</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip pl-[12px] relative shrink-0 w-[143px]" data-node-id="I311:3201;310:2818" data-name="Status">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I311:3201;310:2819" data-name="Payment badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I311:3201;310:2820">Paid</p>
              </div>
            </div>
            <div class="content-stretch flex gap-[6px] items-center justify-end overflow-clip relative shrink-0 w-[94px]" data-node-id="I311:3201;310:2821" data-name="Actions">
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="311:3233" data-name="Row divider" />
          <TablesPaginationFooter class-name="bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative shrink-0 w-full" pagePosition="Page 1 of 1" resultRange="1–6 of 6 invoices" :showDisabledNext="true" :showNext="false" />
        </div>
      </div>
    </div>
  </div>
</template>
