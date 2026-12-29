import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../src/styles/fonts.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../src/styles/tokens.css';
import '../../../src/styles/components.css';
import { PasswordField } from '../../../src/components/forms/fields';
import { SearchInput } from '../../../src/components/forms/SearchInput';
import { ConfirmationDialog } from '../../../src/components/dialogs/Dialog';
import { Button } from '../../../src/components/ui/Button';
import { DropdownMenu } from '../../../src/components/data-display/Display';

export function ComponentFixture() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [result, setResult] = useState('');

  return (
    <main className="container py-4">
      <h1>Isolated component checks</h1>
      <Button isLoading>Pending action</Button>
      <PasswordField label="Test password" />
      <SearchInput
        onSearch={(query) => setResult(`Query: ${query}`)}
        suggestions={[{ id: 'fixture-only', label: 'Fixture result' }]}
        onSelectSuggestion={(suggestion) =>
          setResult(`Selected: ${suggestion.label}`)
        }
      />
      <p role="status" aria-live="polite">
        {result}
      </p>
      <DropdownMenu
        label="Test menu"
        items={[
          {
            id: 'fixture-action',
            label: 'Fixture action',
            onSelect: () => setResult('Menu action selected'),
          },
        ]}
      />
      <Button onClick={() => setDialogOpen(true)}>Open confirmation</Button>
      <ConfirmationDialog
        open={dialogOpen}
        title="Test confirmation"
        description="This fixture has no business operation."
        onConfirm={() => {
          setResult('Confirmed in isolated test fixture');
          setDialogOpen(false);
        }}
        onCancel={() => setDialogOpen(false)}
      />
    </main>
  );
}

const rootElement = document.getElementById('component-test-root');
if (!rootElement) {
  throw new Error('Component test fixture root is missing.');
}

createRoot(rootElement).render(<ComponentFixture />);
