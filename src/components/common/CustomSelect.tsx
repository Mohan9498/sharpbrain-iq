import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  menuAlign?: 'left' | 'right';
}

/**
 * Brand-styled accessible custom dropdown replacing the OS-native <select> popup.
 * Uses SharpBrain IQ's 60% White · 30% Purple · 10% Yellow palette with keyboard & outside-click support.
 */
export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select…',
  ariaLabel,
  className = '',
  buttonClassName = '',
  menuAlign = 'left',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIdx(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        const idx = options.findIndex((o) => o.value === value);
        setActiveIdx(idx >= 0 ? idx : 0);
      } else {
        setActiveIdx((i) => Math.min(options.length - 1, i + 1));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) {
        setActiveIdx((i) => Math.max(0, i - 1));
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (open && activeIdx >= 0 && options[activeIdx]) {
        e.preventDefault();
        onChange(options[activeIdx].value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-2.5 rounded-xl border bg-white px-3.5 py-2.5 text-left text-[0.9rem] font-medium text-ink transition-all cursor-pointer focus:outline-none ${
          open
            ? 'border-purple ring-2 ring-purple/15 shadow-xs'
            : 'border-border-warm hover:border-purple/50'
        } ${buttonClassName}`}
      >
        <span className={`truncate ${selectedOption ? 'text-ink' : 'text-ink-muted'}`}>
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-purple/75 transition-transform duration-200 ${
            open ? 'rotate-180 text-purple' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          className={`sb-select-menu absolute z-50 mt-1.5 max-h-64 min-w-full w-max max-w-xs overflow-y-auto rounded-xl border border-purple-border bg-white p-1.5 shadow-(--shadow-lift) animate-drawer-in ${
            menuAlign === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIdx;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[0.87rem] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-purple-soft font-semibold text-purple'
                      : isActive
                        ? 'bg-purple-tint text-purple-deep'
                        : 'text-ink-secondary hover:bg-purple-tint hover:text-purple-deep'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gold text-purple-deep">
                      <Check className="h-3 w-3" strokeWidth={2.8} />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
