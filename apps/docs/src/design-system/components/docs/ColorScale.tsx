'use client';

import type { ColorFamily } from '../../constants/color-palettes';

/**
 * 한 색 계열을 옅은 단계 → 진한 단계로 한 줄에 펼쳐 보여 줍니다.
 * 아래 표에는 실제로 쓰는 단계만 '쓰는 자리'와 함께 적습니다.
 */
function ColorScale({ family }: { family: ColorFamily }) {
  const usedSteps = family.steps.filter((step) => step.usage);

  return (
    <div className="border-ink-300 overflow-hidden rounded-2xl border">
      <div className="flex">
        {family.steps.map((step) => (
          <div key={step.step} className="min-w-0 flex-1">
            <div
              className={`flex h-20 items-end px-2 pb-2 ${step.className} ${
                step.step === '0' ? 'border-ink-200 border-r' : ''
              }`}
            >
              <span
                className={`text-[12px] font-semibold ${
                  step.isDark ? 'text-white' : 'text-ink-900'
                }`}
              >
                {step.step}
              </span>
            </div>
            {step.hex ? (
              <p className="text-ink-700 truncate px-2 py-1.5 text-[11px]">
                {step.hex}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      {usedSteps.length > 0 ? (
        <dl className="border-ink-200 bg-ink-50 grid grid-cols-2 gap-x-6 gap-y-1.5 border-t px-5 py-4">
          {usedSteps.map((step) => (
            <div key={step.step} className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 rounded-[4px] ring-1 ring-black/5 ${step.className}`}
              />
              <dt className="text-ink-900 w-[86px] shrink-0 text-[13px] font-semibold">
                {family.key}-{step.step}
              </dt>
              <dd className="text-ink-800 min-w-0 truncate text-[13px]">
                {step.usage}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

export { ColorScale };
