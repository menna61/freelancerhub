<script setup>
import TablesPaginationFooter from './TablesPaginationFooter.vue';
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import SearchInput from './SearchInput.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/28b2d82d-3760-4448-8e48-8ed27f7c9b09.png';
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/25d409af-e126-49f1-bb76-e6f294af4777.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/9f0bdd8c-63a3-44fe-bb38-990ee09f780e.svg';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/eb4213a6-147a-4b33-8792-8d31565f18ff.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/6e3cfa94-cc31-4b06-aa3a-543e88d95a18.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/f8c8ba7c-8385-4a43-a6b1-15ff35e435ae.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/29ca22bb-25ae-4a5c-9444-b91656fae991.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/1f10c17a-c7aa-4060-a304-0358805d9ba6.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/4b640543-eb2d-45d1-b0f3-0dd701f22601.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/2b51ba2e-9a60-4b51-8b18-e04a4682a470.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/e043014a-6f02-403d-b71e-429d78875d89.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/78c7af95-cbca-4ffb-a106-e9e4c1c6e654.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/6d590887-2e5f-456e-b9dd-6e21ee202bfe.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/038638c7-5926-4a1e-93e7-f4bbfee4b646.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/014f9ccd-4c06-4bfc-bfba-eb71e14429a5.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/643ea9a4-90ef-488a-9227-1283cbcea8df.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/f89adf08-6179-4963-bfef-424433f8ecc7.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/c5589985-b05e-49bd-9c8c-e0fe0509546f.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/f424d29d-3280-4cdd-8e90-873831995c3d.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/8714bdb5-c458-40e3-bf90-2ae8aed4e0ff.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/a9f2d3ea-c641-4fa0-91d4-ee5b1374567b.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/da51a92d-e7c5-4196-a8a8-20c3300f0adc.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/9ba25835-4aef-4b18-a6c4-4f13f71569af.svg';
const imgGlyph18 = import.meta.env.BASE_URL + 'assets/7d5d6511-fb01-4099-b727-a2d12c5d42b8.svg';
const imgGridIcon = import.meta.env.BASE_URL + 'assets/d1d57579-e7a1-4d54-a0fa-4cf7d84e68e5.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="294:1264" data-name="Projects / Table">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="294:1265" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I294:1265;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I294:1265;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I294:1265;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I294:1265;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I294:1265;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I294:1265;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1265;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I294:1265;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I294:1265;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I294:1265;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I294:1265;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1265;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I294:1265;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I294:1265;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I294:1265;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1265;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I294:1265;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I294:1265;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1265;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I294:1265;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I294:1265;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I294:1265;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I294:1265;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I294:1265;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I294:1265;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I294:1265;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I294:1265;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="294:1266" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="294:1267" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I294:1267;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1267;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I294:1267;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;78:1092;20:139">Clients</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1101;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;78:1101;20:149;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I294:1267;78:1101;20:151">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;221:771;20:139">Calendar</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1119;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;78:1119;20:137;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;78:1119;20:139">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;78:1129;20:139">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I294:1267;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I294:1267;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I294:1267;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1267;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1267;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1267;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I294:1267;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I294:1267;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I294:1267;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I294:1267;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I294:1267;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I294:1267;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I294:1267;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I294:1267;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I294:1267;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I294:1267;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I294:1267;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I294:1267;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I294:1267;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I294:1267;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I294:1267;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="294:1268" data-name="Projects content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="294:1269" data-name="Projects header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="294:1270" data-name="Page title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="294:1271">Projects</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="294:1272">Track project progress, upcoming milestones, and client approvals.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="294:1273" data-name="New project">
            <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[20px]" data-node-id="I294:1273;14:6" data-name="Icon">
              <div class="relative shrink-0 size-[24px]" data-node-id="I294:1273;14:6;80:1235" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I294:1273;14:8">New project</p>
          </div>
        </div>
        <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="294:1274" data-name="Project metrics">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="294:1275" data-name="Active projects">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I294:1275;284:284" data-name="Metric overview">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I294:1275;284:285" data-name="Metric icon">
                <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[24px]" data-node-id="I294:1275;284:286" data-name="Icon/FolderKanban">
                  <div class="relative shrink-0 size-[24px]" data-node-id="I294:1275;284:286;80:1221" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I294:1275;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I294:1275;284:293">Active projects</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I294:1275;284:294">8</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1275;284:295">Currently in progress</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="294:1276" data-name="At-risk projects">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I294:1276;284:284" data-name="Metric overview">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I294:1276;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1276;284:286" data-name="Icon/AlertTriangle">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1276;284:286;51:1019" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I294:1276;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I294:1276;284:293">At-risk projects</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I294:1276;284:294">2</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1276;284:295">Need attention</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="294:1277" data-name="Pending approvals">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I294:1277;284:284" data-name="Metric overview">
              <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I294:1277;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I294:1277;284:286" data-name="Icon/Clock">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I294:1277;284:286;51:843" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I294:1277;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I294:1277;284:293">Pending approvals</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I294:1277;284:294">8</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1277;284:295">Waiting on clients</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="294:1278" data-name="Completed projects">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I294:1278;284:284" data-name="Metric overview">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I294:1278;284:285" data-name="Metric icon">
                <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[24px]" data-node-id="I294:1278;284:286" data-name="Icon/FolderCheck">
                  <div class="relative shrink-0 size-[24px]" data-node-id="I294:1278;284:286;80:1229" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph18" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I294:1278;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I294:1278;284:293">Completed projects</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I294:1278;284:294">12</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1278;284:295">Delivered to clients</p>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="294:1279" data-name="Project portfolio">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[68px] items-center justify-between overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="294:1280" data-name="Project portfolio toolbar">
            <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="294:1281" data-name="Portfolio heading">
              <p class="font-['Inter:Semi_Bold'] font-semibold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px]" data-node-id="294:1282">Project portfolio</p>
              <p class="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="294:1283">6 projects shown</p>
            </div>
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="294:1284" data-name="Project filters">
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-[234px]" value="Search projects…" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[var(--radius-small,8px)] shrink-0" data-node-id="294:1286" data-name="Status filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="294:1287" data-name="All projects">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1288">All projects</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="294:1289" data-name="On track">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1290">On track</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="294:1291" data-name="At risk">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1292">At risk</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="294:1293" data-name="Completed">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1294">Completed</p>
                </div>
              </div>
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] h-[40px] items-center overflow-clip p-[4px] relative rounded-[var(--radius-small,8px)] shrink-0 w-[92px]" data-node-id="294:1701" data-name="Project view">
                <a class="content-stretch cursor-pointer flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[8px]" data-node-id="294:1702" data-name="Cards view">
                  <div class="relative shrink-0 size-[20px]" data-node-id="295:1582" data-name="Grid icon">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGridIcon" />
                  </div>
                </a>
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[8px]" data-node-id="294:1704" data-name="Table view">
                  <div class="overflow-clip relative shrink-0 size-[20px]" data-node-id="295:1584" data-name="Table icon">
                    <div class="absolute border-[1.5px] border-[var(--text-brand,#533cd6)] border-solid h-[14px] left-[2px] rounded-[2px] top-[3px] w-[16px]" data-node-id="295:1585" data-name="Table outline" />
                    <div class="absolute bg-[var(--text-brand,#533cd6)] h-[1.5px] left-[3px] top-[7px] w-[14px]" data-node-id="295:1586" data-name="Row divider" />
                    <div class="absolute bg-[var(--text-brand,#533cd6)] h-[1.5px] left-[3px] top-[12px] w-[14px]" data-node-id="295:1587" data-name="Row divider" />
                    <div class="absolute bg-[var(--text-brand,#533cd6)] h-[8px] left-[8px] top-[8px] w-[1.5px]" data-node-id="295:1588" data-name="Column divider" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="294:1680" data-name="Project table">
            <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[12px] h-[42px] items-center overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="294:1681" data-name="Column headings">
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="294:1682" data-name="Project">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1683">Project</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="294:1684" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1685">Client</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="294:1686" data-name="Status">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1687">Status</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="294:1688" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1689">Progress</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="294:1690" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1691">Next milestone</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="294:1692" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1693">Due date</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="294:1694" data-name="Actions">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="294:1695">Actions</p>
              </div>
            </div>
            <a class="bg-[var(--surface-primary,white)] content-stretch cursor-pointer flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1706" data-name="Medilink Website Redesign">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1706;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1706;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] text-left tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1706;294:1661">MW</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] text-left whitespace-nowrap" data-node-id="I294:1706;294:1662">Medilink Website Redesign</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1706;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] text-left whitespace-nowrap" data-node-id="I294:1706;294:1664">Medilink</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1706;294:1665" data-name="Status">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1706;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] text-left tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1706;294:1667">On track</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1706;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] text-left whitespace-nowrap" data-node-id="I294:1706;294:1669">78%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1706;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] text-left whitespace-nowrap" data-node-id="I294:1706;294:1671">Homepage approval</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1706;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] text-left whitespace-nowrap" data-node-id="I294:1706;294:1673">Sep 28</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1706;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </a>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="294:1728" data-name="Row divider" />
            <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1729" data-name="Brand Identity System">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1729;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1729;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1729;294:1661">BI</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1729;294:1662">Brand Identity System</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1729;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1729;294:1664">Aura Studio</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1729;294:1665" data-name="Status">
                <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1729;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--secondary-700,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1729;294:1667">At risk</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1729;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1729;294:1669">32%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1729;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1729;294:1671">Logo direction approval</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1729;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1729;294:1673">Nov 2</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1729;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="294:1751" data-name="Row divider" />
            <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1752" data-name="Mobile App UI Design">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1752;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1752;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1752;294:1661">MA</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1752;294:1662">Mobile App UI Design</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1752;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1752;294:1664">Lumino Tech</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1752;294:1665" data-name="Status">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1752;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1752;294:1667">On track</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1752;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1752;294:1669">60%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1752;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1752;294:1671">Prototype handoff</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1752;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1752;294:1673">Oct 15</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1752;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="294:1774" data-name="Row divider" />
            <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1775" data-name="Rejuvera Landing Page">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1775;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1775;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1775;294:1661">RL</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1775;294:1662">Rejuvera Landing Page</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1775;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1775;294:1664">Rejuvera</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1775;294:1665" data-name="Status">
                <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1775;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1775;294:1667">In review</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1775;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1775;294:1669">92%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1775;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1775;294:1671">Client feedback</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1775;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1775;294:1673">Oct 8</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1775;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="294:1797" data-name="Row divider" />
            <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1798" data-name="Northstar Product Portal">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1798;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1798;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1798;294:1661">NP</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1798;294:1662">Northstar Product Portal</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1798;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1798;294:1664">Northstar Labs</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1798;294:1665" data-name="Status">
                <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1798;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--secondary-700,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1798;294:1667">At risk</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1798;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1798;294:1669">46%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1798;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1798;294:1671">Scope confirmation</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1798;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1798;294:1673">Oct 18</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1798;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="294:1820" data-name="Row divider" />
            <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[12px] h-[72px] items-center px-[24px] relative shrink-0 w-full" data-node-id="294:1821" data-name="Design System Audit">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-[267px]" data-node-id="I294:1821;294:1659" data-name="Project">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="I294:1821;294:1660" data-name="Project initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1821;294:1661">DM</p>
                </div>
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1821;294:1662">Design System Audit</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="I294:1821;294:1663" data-name="Client">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I294:1821;294:1664">Lumino Tech</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[104px]" data-node-id="I294:1821;294:1665" data-name="Status">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I294:1821;294:1666" data-name="Health badge">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I294:1821;294:1667">On track</p>
                </div>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[152px]" data-node-id="I294:1821;294:1668" data-name="Progress">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1821;294:1669">54%</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[190px]" data-node-id="I294:1821;294:1670" data-name="Next milestone">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1821;294:1671">Component inventory</p>
              </div>
              <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[106px]" data-node-id="I294:1821;294:1672" data-name="Due date">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I294:1821;294:1673">Oct 24</p>
              </div>
              <div class="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[38px]" data-node-id="I294:1821;294:1674" data-name="Actions">
                <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="308:2786" data-name="Pagination divider" />
            <TablesPaginationFooter class-name="bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative shrink-0 w-full" pagePosition="Page 1 of 4" resultRange="1–6 of 20 projects" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
