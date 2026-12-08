<script setup>
import TablesPaginationFooter from './TablesPaginationFooter.vue';
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import IconDownload from './IconDownload.vue';
import SearchInput from './SearchInput.vue';
import IconChevronRight from './IconChevronRight.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/ce53ca8a-8483-4ee1-b46d-8e264db29d3b.png';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/62e4c423-a03b-4f21-9c9b-e10fd20af685.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/bb46ae27-924c-4c5d-a4e5-1fbb46f90341.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/341081a0-a5d8-4f85-add8-8bbb32956eef.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/32fe161f-bd71-41a5-9213-245671beb90e.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/bcbd7683-6d6b-40f9-b2a2-f310a6eb76fc.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/de3658ec-2c32-4395-81e3-c9d3f77453d9.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/9f2aa44e-2c93-46b7-bc5a-827a40376f55.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/a38941f4-f70e-45cc-9ff8-7a46abf8c204.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/9982ea35-ac1c-4801-82fe-1b832f74400b.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/c203cbc5-13f8-4e43-829b-43397959ad59.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/12fe3d70-cb40-4b34-a372-5d3468983f9a.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/611b5e31-a2b1-4a0f-8836-c35c17eeb12b.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/8523494f-65d0-420d-bf5c-50d79ecc674e.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/cb11d8cb-e0ae-4f64-9778-6976e1023a47.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/b2bf1be8-b480-49a4-ba97-bacea6c31b75.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/57eadd9d-0ee3-447b-8b8c-e26d21fa930c.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/b91fd485-d026-4dc8-8d6c-330d17ca18e3.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/404490b5-37de-4de4-ad75-5ef6c582efb7.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/1b956402-544f-4853-b195-7f90489d1c5c.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/94e1dab4-3e96-4ca5-a94e-0cbbd0213cca.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/7ab9967a-f85c-4dcf-a295-a0932c18aea5.svg';
const imgGlyph18 = import.meta.env.BASE_URL + 'assets/f0287a7f-c031-4652-908f-7766339c06df.svg';
const imgGlyph19 = import.meta.env.BASE_URL + 'assets/cc89b766-a354-4e99-97d3-7a2eaa37aa99.svg';
const imgGlyph20 = import.meta.env.BASE_URL + 'assets/674e9e73-9cf3-4431-aff0-734871e4cce7.svg';
const imgGlyph21 = import.meta.env.BASE_URL + 'assets/ee53be25-191d-4c44-91cd-fb92a04cd000.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="299:1952" data-name="Files / Medilink Website Redesign">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="299:1953" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I299:1953;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I299:1953;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I299:1953;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I299:1953;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I299:1953;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I299:1953;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1953;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I299:1953;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I299:1953;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I299:1953;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I299:1953;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1953;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I299:1953;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I299:1953;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I299:1953;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1953;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I299:1953;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I299:1953;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1953;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I299:1953;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I299:1953;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I299:1953;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I299:1953;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I299:1953;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1953;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:1953;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I299:1953;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="299:1954" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="299:1955" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I299:1955;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:1955;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I299:1955;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;78:1092;20:139">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;78:1101;20:139">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;221:771;20:139">Calendar</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1119;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;78:1119;20:149;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I299:1955;78:1119;20:151">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;78:1129;20:139">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I299:1955;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I299:1955;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I299:1955;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1955;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1955;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1955;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I299:1955;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I299:1955;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I299:1955;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I299:1955;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I299:1955;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I299:1955;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I299:1955;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I299:1955;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I299:1955;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I299:1955;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I299:1955;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I299:1955;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I299:1955;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I299:1955;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I299:1955;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="299:1956" data-name="Files content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="299:1957" data-name="Files header">
          <div class="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="299:1958" data-name="Page title">
            <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="299:2363" data-name="Breadcrumb">
              <a class="content-stretch cursor-pointer flex items-start overflow-clip relative shrink-0" data-node-id="299:2364" data-name="Back to Files">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] text-left tracking-[0.1px] whitespace-nowrap" data-node-id="299:2365">Files</p>
              </a>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:2366">/</p>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:2367">Medilink</p>
            </div>
            <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[40px] not-italic relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px] whitespace-nowrap" data-node-id="299:1959">Medilink Website Redesign</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="299:1961" data-name="Upload files">
            <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I299:1961;14:6" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1961;14:6;51:889" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I299:1961;14:8">Upload files</p>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="299:1962" data-name="Project folders">
          <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px] whitespace-nowrap" data-node-id="299:1963">Subfolders</p>
          <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="299:1964" data-name="Folders">
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="299:1965" data-name="Brief &amp; scope">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I299:1965;296:1578" data-name="Folder controls">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I299:1965;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1965;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1965;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I299:1965;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1965;296:1586">{{ `Brief &amp; scope` }}</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I299:1965;296:1587">2 files</p>
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="299:1966" data-name="Design work">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I299:1966;296:1578" data-name="Folder controls">
                <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I299:1966;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1966;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1966;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I299:1966;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1966;296:1586">Design work</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I299:1966;296:1587">5 files</p>
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="299:1967" data-name="Feedback &amp; approvals">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I299:1967;296:1578" data-name="Folder controls">
                <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I299:1967;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1967;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1967;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I299:1967;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1967;296:1586">{{ `Feedback &amp; approvals` }}</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I299:1967;296:1587">2 files</p>
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="299:1968" data-name="Final deliverables">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I299:1968;296:1578" data-name="Folder controls">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I299:1968;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1968;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1968;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph18" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I299:1968;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1968;296:1586">Final deliverables</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I299:1968;296:1587">3 files</p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="299:1969" data-name="Recent files">
          <div class="content-stretch flex h-[72px] items-center justify-between overflow-clip px-[var(--spacing-16,16px)] relative shrink-0 w-full" data-node-id="299:1970" data-name="Files toolbar">
            <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="299:1971" data-name="Recent files title">
              <p class="font-['Inter:Semi_Bold'] font-semibold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px]" data-node-id="299:1972">Recent project files</p>
              <p class="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="299:1973">6 of 12 files shown</p>
            </div>
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="299:1974" data-name="File filters">
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-[246px]" value="Search files…" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[var(--radius-small,8px)] shrink-0" data-node-id="299:1976" data-name="Access filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="299:1977" data-name="All files">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1978">All files</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="299:1979" data-name="Shared">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1980">Shared</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="299:1981" data-name="Private">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1982">Private</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[16px] h-[42px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="299:1983" data-name="Column headings">
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[324px]" data-node-id="299:1984" data-name="File name">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1985">File name</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[244px]" data-node-id="299:1986" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1987">Folder</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="299:1988" data-name="Access">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1989">Access</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[155px]" data-node-id="299:1990" data-name="Last modified">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1991">Last modified</p>
            </div>
            <div class="content-stretch flex items-start justify-end overflow-clip pr-[11px] relative shrink-0 w-[124px]" data-node-id="299:1992" data-name="Actions">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="299:1993">Actions</p>
            </div>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:1994" data-name="Homepage Prototype.fig">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:1994;296:1589" data-name="File">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:1994;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1994;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1994;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph19" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:1994;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1994;296:1599">Homepage Prototype.fig</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:1994;296:1600">Figma · 8.4 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:1994;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:1994;296:1602">Design work</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:1994;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:1994;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:1994;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:1994;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1994;296:1607">Today, 10:42 AM</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:1994;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="299:1995" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:1996" data-name="Client Feedback.pdf">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:1996;296:1589" data-name="File">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:1996;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1996;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1996;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph20" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:1996;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1996;296:1599">Client Feedback.pdf</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:1996;296:1600">PDF · 820 KB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:1996;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:1996;296:1602">{{ `Feedback &amp; approvals` }}</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:1996;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:1996;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:1996;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:1996;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1996;296:1607">Today, 9:16 AM</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:1996;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="299:1997" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:1998" data-name="Design Handoff.pdf">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:1998;296:1589" data-name="File">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:1998;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:1998;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:1998;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph20" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:1998;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:1998;296:1599">Design Handoff.pdf</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:1998;296:1600">PDF · 3.8 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:1998;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:1998;296:1602">Final deliverables</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:1998;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:1998;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:1998;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:1998;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:1998;296:1607">Yesterday</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:1998;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="299:1999" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:2000" data-name="Homepage Wireframes.pdf">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:2000;296:1589" data-name="File">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:2000;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:2000;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:2000;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph20" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:2000;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:2000;296:1599">Homepage Wireframes.pdf</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:2000;296:1600">PDF · 2.1 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:2000;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:2000;296:1602">Design work</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:2000;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:2000;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:2000;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:2000;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:2000;296:1607">Yesterday</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:2000;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="299:2001" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:2002" data-name="Website Assets.zip">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:2002;296:1589" data-name="File">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:2002;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:2002;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:2002;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph21" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:2002;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:2002;296:1599">Website Assets.zip</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:2002;296:1600">ZIP · 18.6 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:2002;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:2002;296:1602">Final deliverables</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:2002;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:2002;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:2002;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:2002;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:2002;296:1607">Nov 26</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:2002;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="299:2003" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="299:2004" data-name="Client Brief.docx">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I299:2004;296:1589" data-name="File">
              <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I299:2004;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I299:2004;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:2004;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph19" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I299:2004;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I299:2004;296:1599">Client Brief.docx</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I299:2004;296:1600">Word · 640 KB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I299:2004;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I299:2004;296:1602">{{ `Brief &amp; scope` }}</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I299:2004;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I299:2004;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I299:2004;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I299:2004;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I299:2004;296:1607">Nov 25</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I299:2004;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="308:2812" data-name="Pagination divider" />
          <TablesPaginationFooter class-name="bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative shrink-0 w-full" pagePosition="Page 1 of 2" resultRange="1–6 of 12 files" />
        </div>
      </div>
    </div>
  </div>
</template>
