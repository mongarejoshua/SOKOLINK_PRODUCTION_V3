import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import {
  CurrencyField,
  CheckboxField,
  PasswordField,
  PhoneField,
  RadioGroupField,
  SearchableSelectField,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
} from '@/components/forms/fields';
import { SearchInput } from '@/components/forms/SearchInput';
import { Pagination } from '@/components/data-display/Pagination';
import { DataTable } from '@/components/data-display/DataTable';
import { ConfirmationDialog } from '@/components/dialogs/Dialog';
import {
  EmptyState,
  ErrorState,
  LoadingSpinner,
} from '@/components/feedback/Feedback';
import { FileUploadField } from '@/components/forms/FileUploadField';
import { useValidatedForm } from '@/validation/useValidatedForm';

function ValidatedEmailForm({
  onSubmit,
}: {
  onSubmit: (data: { email: string }) => void;
}) {
  const schema = z.object({
    email: z.string().email('Enter a valid email address.'),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useValidatedForm(schema, {
    defaultValues: { email: '' },
  });
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <TextField
        label="Email"
        type="email"
        required
        registration={register('email')}
        error={errors.email?.message}
      />
      <button type="submit">Submit form</button>
    </form>
  );
}

describe('reusable form controls', () => {
  it('disables a loading button and prevents activation', async () => {
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        Save
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Loading' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Loading' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('connects RHF/Zod field errors accessibly and submits valid values', async () => {
    const onSubmit = vi.fn();
    render(<ValidatedEmailForm onSubmit={onSubmit} />);
    const email = screen.getByRole('textbox', { name: /email/i });
    await userEvent.type(email, 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: 'Submit form' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Enter a valid email address.',
    );
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(onSubmit).not.toHaveBeenCalled();

    await userEvent.clear(email);
    await userEvent.type(email, 'person@example.ke');
    await userEvent.click(screen.getByRole('button', { name: 'Submit form' }));
    await waitFor(() =>
      expect(onSubmit.mock.calls[0]?.[0]).toEqual({
        email: 'person@example.ke',
      }),
    );
  });

  it('toggles password visibility with an accessible label', async () => {
    render(<PasswordField label="Password" />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');
    await userEvent.click(
      screen.getByRole('button', { name: 'Show password' }),
    );
    expect(password).toHaveAttribute('type', 'text');
    await userEvent.click(
      screen.getByRole('button', { name: 'Hide password' }),
    );
    expect(password).toHaveAttribute('type', 'password');
  });

  it('renders labeled phone and KES currency inputs with useful input modes', () => {
    render(
      <>
        <PhoneField label="Phone number" />
        <CurrencyField label="Amount" />
      </>,
    );
    expect(
      screen.getByRole('textbox', { name: 'Phone number' }),
    ).toHaveAttribute('type', 'tel');
    expect(screen.getByLabelText('Amount')).toHaveAttribute(
      'inputmode',
      'decimal',
    );
    expect(screen.getByText('KES')).toBeInTheDocument();
  });

  it('renders accessible select, searchable select, textarea, checkbox, radio, and switch fields', async () => {
    const user = userEvent.setup();
    const onRegionChange = vi.fn();
    render(
      <>
        <SelectField
          label="Region"
          required
          placeholder="Choose a region"
          options={[{ value: 'nairobi', label: 'Nairobi' }]}
        />
        <SearchableSelectField
          label="County"
          options={[
            { value: 'nairobi', label: 'Nairobi' },
            { value: 'kiambu', label: 'Kiambu' },
          ]}
          onChange={onRegionChange}
        />
        <TextareaField label="Notes" hint="Optional details" />
        <CheckboxField label="Accept policy" required />
        <RadioGroupField
          label="Contact method"
          name="contact"
          options={[
            { value: 'email', label: 'Email' },
            { value: 'phone', label: 'Phone' },
          ]}
        />
        <SwitchField label="Enable updates" />
      </>,
    );
    expect(screen.getByLabelText(/Region/)).toBeRequired();
    expect(screen.getByLabelText('Notes')).toHaveAttribute(
      'aria-describedby',
      expect.any(String),
    );
    expect(
      screen.getByRole('group', { name: 'Contact method' }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('combobox', { name: 'County' }));
    await user.type(screen.getByRole('combobox', { name: 'County' }), 'ki');
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onRegionChange).toHaveBeenCalledWith('kiambu');
    expect(
      screen.getByRole('checkbox', { name: 'Enable updates' }),
    ).toBeInTheDocument();
  });

  it('debounces service-backed search and supports suggestion keyboard selection', async () => {
    const onSearch = vi.fn();
    const onSelectSuggestion = vi.fn();
    const user = userEvent.setup();
    render(
      <SearchInput
        onSearch={onSearch}
        debounceMs={10}
        suggestions={[{ id: 'provided', label: 'Service result' }]}
        onSelectSuggestion={onSelectSuggestion}
      />,
    );
    const input = screen.getByRole('combobox', { name: 'Search' });
    await user.type(input, 'provided');
    await waitFor(() => expect(onSearch).toHaveBeenCalledWith('provided'));
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelectSuggestion).toHaveBeenCalledWith({
      id: 'provided',
      label: 'Service result',
    });
  });
});

describe('data, file, and feedback components', () => {
  it('handles zero/invalid page boundaries and reports pagination state', () => {
    const onPageChange = vi.fn();
    const { rerender } = render(
      <Pagination
        page={8}
        pageSize={10}
        totalItems={21}
        onPageChange={onPageChange}
      />,
    );
    expect(screen.getByText('Showing 21–21 of 21')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
    rerender(
      <Pagination
        page={8}
        pageSize={10}
        totalItems={0}
        onPageChange={onPageChange}
      />,
    );
    expect(screen.getByText('No records')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Previous page' }),
    ).toBeDisabled();
  });

  it('sorts typed table rows and displays an honest empty state', async () => {
    const rows = [
      { id: 'b', name: 'Zuri' },
      { id: 'a', name: 'Amina' },
    ];
    const columns = [
      {
        id: 'name',
        header: 'Name',
        accessor: (row: (typeof rows)[number]) => row.name,
        sortValue: (row: (typeof rows)[number]) => row.name,
      },
    ];
    const { rerender } = render(
      <DataTable
        rows={rows}
        columns={columns}
        rowKey={(row) => row.id}
        caption="People"
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Sort by Name' }));
    const bodyRows = screen.getAllByRole('row').slice(1);
    expect(bodyRows[0]).toHaveTextContent('Amina');
    rerender(
      <DataTable
        rows={[]}
        columns={columns}
        rowKey={(row) => row.id}
        caption="People"
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      'No records to display.',
    );
    rerender(
      <DataTable
        rows={rows}
        columns={columns}
        rowKey={(row) => row.id}
        caption="People"
        pagination={{
          page: 99,
          pageSize: 1,
          totalItems: 2,
          onPageChange: vi.fn(),
        }}
      />,
    );
    expect(screen.getAllByRole('row')[1]).toHaveTextContent('Zuri');
    expect(screen.getByText('Showing 2–2 of 2')).toBeInTheDocument();
  });

  it('keeps server-side rows in service order and forwards sort/page controls', async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    const onPageChange = vi.fn();
    const rows = [
      { id: 'b', name: 'Zuri' },
      { id: 'a', name: 'Amina' },
    ];
    const columns = [
      {
        id: 'name',
        header: 'Name',
        accessor: (row: (typeof rows)[number]) => row.name,
        sortValue: (row: (typeof rows)[number]) => row.name,
      },
    ];
    render(
      <DataTable
        rows={rows}
        columns={columns}
        rowKey={(row) => row.id}
        caption="Service records"
        sortMode="server"
        sort={{ columnId: 'name', direction: 'asc' }}
        onSortChange={onSortChange}
        pagination={{
          page: 1,
          pageSize: 1,
          totalItems: 21,
          onPageChange,
        }}
      />,
    );
    const bodyRows = screen.getAllByRole('row').slice(1);
    expect(bodyRows[0]).toHaveTextContent('Zuri');
    await user.click(screen.getByRole('button', { name: 'Sort by Name' }));
    expect(onSortChange).toHaveBeenCalledWith({
      columnId: 'name',
      direction: 'desc',
    });
    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('offers file selection, client validation, previews and cleanup', async () => {
    const createUrl = vi.fn().mockReturnValue('blob:preview');
    const revokeUrl = vi.fn();
    vi.stubGlobal('URL', {
      createObjectURL: createUrl,
      revokeObjectURL: revokeUrl,
    });
    const onFilesChange = vi.fn();
    const { unmount } = render(
      <FileUploadField
        label="Profile image"
        accept={['image/*']}
        maxSizeBytes={50}
        onFilesChange={onFilesChange}
      />,
    );
    const file = new File(['image content'], 'profile.png', {
      type: 'image/png',
    });
    await userEvent.upload(screen.getByLabelText('Profile image'), file);
    expect(onFilesChange).toHaveBeenCalledWith([file]);
    expect(screen.getByAltText('Preview of profile.png')).toHaveAttribute(
      'src',
      'blob:preview',
    );
    unmount();
    expect(revokeUrl).toHaveBeenCalledWith('blob:preview');
    vi.unstubAllGlobals();
  });

  it('confirms or cancels in an accessible dialog and exposes state components', async () => {
    const confirm = vi.fn();
    const cancel = vi.fn();
    const { rerender } = render(
      <ConfirmationDialog
        open
        title="Confirm change"
        description="This does not perform an operation by itself."
        onConfirm={confirm}
        onCancel={cancel}
      />,
    );
    expect(
      screen.getByRole('dialog', { name: 'Confirm change' }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(confirm).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(cancel).toHaveBeenCalledOnce();
    rerender(
      <div>
        <LoadingSpinner label="Loading records" />
        <EmptyState title="No items" description="No records are available." />
        <ErrorState description="Request failed." onRetry={confirm} />
      </div>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Loading records');
    expect(
      screen.getByRole('heading', { name: 'No items' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});
