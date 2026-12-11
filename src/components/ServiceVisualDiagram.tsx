import {
  Globe,
  Search,
  ShoppingBag,
  Layers,
  Smartphone,
  BarChart3,
  Rocket,
  Bot,
  MessageSquare,
  BookOpen,
  Mic,
  Mail,
  MessageCircle,
  Users,
  Workflow,
} from 'lucide-react';
import { ServiceItem } from '../data/servicesData';

interface ServiceVisualDiagramProps {
  type: ServiceItem['visualType'];
}

export function ServiceVisualDiagram({ type }: ServiceVisualDiagramProps) {
  const renderDigitalGraphic = () => {
    switch (type) {
      case 'web':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00C8F0]" />
                <span className="w-2 h-2 rounded-full bg-[#70E5FA]/60" />
                <span className="w-14 h-2 rounded-full bg-[#A9C4D9]/45" />
              </div>
              <Globe className="w-3.5 h-3.5 text-[#00C8F0]" />
            </div>
            <div className="my-2 space-y-2">
              <div className="w-2/3 h-3 rounded-full bg-[#101E35] dark:bg-white/85" />
              <div className="w-full h-2 rounded-full bg-[#A9C4D9]/45" />
              <div className="w-4/5 h-2 rounded-full bg-[#A9C4D9]/30" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 rounded-xl bg-gradient-to-br from-[#00C8F0]/25 to-[#70E5FA]/40 border border-[#00C8F0]/25" />
              <div className="h-8 rounded-xl bg-white dark:bg-[#172B49] shadow-xs" />
              <div className="h-8 rounded-xl bg-white dark:bg-[#172B49] shadow-xs" />
            </div>
          </div>
        );
      case 'seo':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#172B49] shadow-xs">
              <Search className="w-3.5 h-3.5 text-[#00C8F0]" />
              <div className="w-28 h-2 rounded-full bg-[#A9C4D9]/55" />
            </div>
            <div className="space-y-2 my-1.5">
              <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#EAF4FA] to-[#70E5FA]/30 dark:from-[#24517D]/45 dark:to-[#00C8F0]/20">
                <div className="w-1/2 h-2 rounded-full bg-[#00C8F0] mb-1.5" />
                <div className="w-full h-1.5 rounded-full bg-[#101E35]/20 dark:bg-white/25" />
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#172B49] shadow-xs">
                <div className="w-2/3 h-2 rounded-full bg-[#101E35]/65 dark:bg-white/65 mb-1.5" />
                <div className="w-4/5 h-1.5 rounded-full bg-[#A9C4D9]/40" />
              </div>
            </div>
          </div>
        );
      case 'ecommerce':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-16 h-2.5 rounded-full bg-[#101E35]/80 dark:bg-white/80" />
              <ShoppingBag className="w-4 h-4 text-[#00C8F0]" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 my-2">
              <div className="p-2 rounded-xl bg-white dark:bg-[#172B49] shadow-xs">
                <div className="h-9 rounded-lg bg-gradient-to-br from-[#00C8F0]/25 to-[#70E5FA]/45 mb-1.5" />
                <div className="w-3/4 h-2 rounded-full bg-[#101E35]/65 dark:bg-white/65" />
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#172B49] shadow-xs">
                <div className="h-9 rounded-lg bg-gradient-to-br from-[#101E35]/15 to-[#24517D]/30 dark:from-[#24517D]/55 dark:to-[#70E5FA]/20 mb-1.5" />
                <div className="w-2/3 h-2 rounded-full bg-[#101E35]/65 dark:bg-white/65" />
              </div>
            </div>
            <div className="h-6 rounded-lg bg-gradient-to-r from-[#008FB8] via-[#00C8F0] to-[#39D9FF] flex items-center justify-center shadow-xs">
              <div className="w-14 h-1.5 rounded-full bg-[#101E35]" />
            </div>
          </div>
        );
      case 'webapp':
        return (
          <div className="w-full h-full flex gap-2.5 p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="w-12 rounded-xl bg-white dark:bg-[#172B49] shadow-xs p-2 space-y-2">
              <Layers className="w-4 h-4 text-[#00C8F0] mx-auto" />
              <div className="h-1.5 rounded-full bg-[#A9C4D9]/45" />
              <div className="h-1.5 rounded-full bg-[#A9C4D9]/45" />
              <div className="h-1.5 rounded-full bg-[#A9C4D9]/45" />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div className="h-6 rounded-xl bg-white dark:bg-[#172B49] shadow-xs" />
              <div className="grid grid-cols-2 gap-2 flex-1 mt-2">
                <div className="rounded-xl bg-gradient-to-br from-[#EAF4FA] to-[#70E5FA]/40 dark:from-[#24517D]/50 dark:to-[#00C8F0]/25" />
                <div className="rounded-xl bg-white dark:bg-[#172B49] shadow-xs" />
              </div>
            </div>
          </div>
        );
      case 'mobile':
        return (
          <div className="w-full h-full flex items-center justify-center p-3 bg-gradient-to-br from-[#F5F8FC] to-[#EAF4FA] dark:from-[#101E35] dark:to-[#172B49] rounded-2xl">
            <div className="w-24 h-full bg-white dark:bg-[#172B49] rounded-2xl border border-[#24517D]/15 dark:border-[#70E5FA]/20 shadow-md p-2.5 flex flex-col justify-between">
              <div className="w-8 h-1 rounded-full bg-[#101E35]/20 dark:bg-white/20 mx-auto" />
              <div className="space-y-1.5">
                <div className="h-8 rounded-xl bg-gradient-to-br from-[#EAF4FA] to-[#70E5FA]/50 dark:from-[#24517D]/60 dark:to-[#00C8F0]/30 flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-[#008FB8] dark:text-[#00C8F0]" />
                </div>
                <div className="h-2 rounded-full bg-[#A9C4D9]/50" />
                <div className="h-2 w-2/3 rounded-full bg-[#A9C4D9]/35" />
              </div>
              <div className="h-4 rounded-md bg-[#00C8F0]" />
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#4D627B] dark:text-[#A9C4D9]">
                Reporting View
              </span>
              <BarChart3 className="w-4 h-4 text-[#00C8F0]" />
            </div>
            <div className="flex items-end gap-2 h-16 pt-2">
              <div className="flex-1 h-7 rounded-t-lg bg-[#A9C4D9]/45" />
              <div className="flex-1 h-11 rounded-t-lg bg-gradient-to-t from-[#24517D] to-[#70E5FA]" />
              <div className="flex-1 h-9 rounded-t-lg bg-[#A9C4D9]/45" />
              <div className="flex-1 h-14 rounded-t-lg bg-gradient-to-t from-[#008FB8] to-[#39D9FF]" />
              <div className="flex-1 h-12 rounded-t-lg bg-gradient-to-t from-[#101E35] to-[#24517D]" />
            </div>
          </div>
        );
      case 'mvp':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-white via-[#F5F8FC] to-[#EAF4FA] dark:from-[#172B49] dark:via-[#101E35] dark:to-[#172B49] rounded-2xl border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#4D627B] dark:text-[#A9C4D9]">
                Prototype Flow
              </span>
              <Rocket className="w-4 h-4 text-[#00C8F0]" />
            </div>
            <div className="flex items-center justify-between gap-2 my-auto">
              <div className="flex-1 p-2 rounded-xl bg-white dark:bg-[#172B49] shadow-xs text-center text-[11px] text-[#101E35] dark:text-white">
                Concept
              </div>
              <span className="text-[#00C8F0] text-xs font-bold">→</span>
              <div className="flex-1 p-2 rounded-xl bg-gradient-to-br from-[#00C8F0]/25 to-[#70E5FA]/45 text-center text-[11px] font-semibold text-[#101E35] dark:text-white">
                Prototype
              </div>
              <span className="text-[#00C8F0] text-xs font-bold">→</span>
              <div className="flex-1 p-2 rounded-xl bg-white dark:bg-[#172B49] shadow-xs text-center text-[11px] text-[#101E35] dark:text-white">
                Launch
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const automationIcons: Record<string, typeof Bot> = {
    agent: Bot,
    support: MessageSquare,
    knowledge: BookOpen,
    voice: Mic,
    workspace: Mail,
    whatsapp: MessageCircle,
    crm: Users,
    workflow: Workflow,
  };

  const Icon = automationIcons[type];
  if (Icon) {
    return (
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EAF4FA] via-[#FFFFFF] to-[#70E5FA]/40 dark:from-[#24517D]/70 dark:via-[#172B49] dark:to-[#00C8F0]/25 border border-[#00C8F0]/30 shadow-[0_10px_24px_-8px_rgba(0,200,240,0.3)] flex items-center justify-center text-[#008FB8] dark:text-[#00C8F0] shrink-0">
        <Icon className="w-5 h-5" strokeWidth={1.85} />
      </div>
    );
  }

  return (
    <div className="h-36 w-full rounded-2xl bg-[#EAF4FA]/70 dark:bg-[#101E35]/80 p-2.5 border border-[#24517D]/10 dark:border-[#70E5FA]/12">
      {renderDigitalGraphic()}
    </div>
  );
}
