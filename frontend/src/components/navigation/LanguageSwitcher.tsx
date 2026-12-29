import i18n from '@/locales/i18n';
import { useAppStore } from '@/stores/appStore';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  function change(next: 'en' | 'sw') {
    setLanguage(next);
    void i18n.changeLanguage(next);
  }

  return (
    <label
      className={`language-switcher${compact ? ' language-switcher--compact' : ''}`}
    >
      <span className="visually-hidden">Language</span>
      <select
        className="form-select form-select-sm"
        value={language}
        onChange={(event) => change(event.currentTarget.value as 'en' | 'sw')}
      >
        <option value="en">English</option>
        <option value="sw">Kiswahili</option>
      </select>
    </label>
  );
}
