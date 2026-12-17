import { CustomSelect } from './CustomSelect';
import { Field } from './FormField';

type CategorySelectProps<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  options: T[];
  error?: string;
  label?: string;
};

/** 등록 폼의 카테고리 선택 — 공용 CustomSelect(커스텀 드롭다운)를 48px 크기로 씁니다. */
export function CategorySelect<T extends string>({
  value,
  onChange,
  options,
  error,
  label = '카테고리',
}: CategorySelectProps<T>) {
  return (
    <Field label={label}>
      <CustomSelect
        value={value}
        onChange={(next) => onChange(next as T)}
        options={options.map((item) => ({ value: item, label: item }))}
        placeholder="카테고리를 선택하세요"
        allowEmpty={false}
        invalid={Boolean(error)}
        size="lg"
      />
      {error ? <p className="text-xs text-rose-500">{error}</p> : null}
    </Field>
  );
}
