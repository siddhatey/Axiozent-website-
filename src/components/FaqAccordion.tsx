import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FaqItem } from '../data/servicesData';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  description?: string;
  background?: 'white' | 'light';
}

export function FaqAccordion({
  items,
  heading = 'Frequently Asked Questions',
  description = 'Clear answers to common questions about how we work and what we create.',
  background = 'white',
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      aria-label={heading}
      className={`py-20 lg:py-28 transition-colors ${
        background === 'light'
          ? 'bg-[#F5F8FC] dark:bg-[#172B49]'
          : 'bg-white dark:bg-[#101E35]'
      }`}
    >
      <div className="max-w-[920px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#101E35] dark:text-white">
            {heading}
          </h2>
          <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
            {description}
          </p>
        </div>

        <div className="divide-y divide-[#24517D]/12 dark:divide-[#70E5FA]/15 border-y border-[#24517D]/12 dark:border-[#70E5FA]/15">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-trigger`;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center justify-between gap-6 text-left py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8F0] rounded-sm"
                  >
                    <span className="font-display text-[17px] sm:text-lg font-semibold text-[#101E35] dark:text-white">
                      {item.question}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-45 text-[#00C8F0]'
                          : 'text-[#4D627B] dark:text-[#A9C4D9]'
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      data-speakable="true"
                      className="pt-3.5 text-[15px] sm:text-base leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] pr-8"
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
