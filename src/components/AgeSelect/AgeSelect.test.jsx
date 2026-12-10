import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import AgeSelect from './AgeSelect';

const emptyBirth = { day: '', month: '', year: '' };

describe('AgeSelect', () => {
  it('показує підпис і три списки', () => {
    render(<AgeSelect birth={emptyBirth} onChange={() => {}} />);

    expect(screen.getByText('Вік:')).toBeInTheDocument();
    expect(screen.getAllByRole('combobox')).toHaveLength(3);
  });

  it('має потрібну кількість варіантів (разом із підказкою)', () => {
    render(<AgeSelect birth={emptyBirth} onChange={() => {}} />);
    const [day, month, year] = screen.getAllByRole('combobox');

    expect(within(day).getAllByRole('option')).toHaveLength(32);
    expect(within(month).getAllByRole('option')).toHaveLength(13);
    expect(within(year).getAllByRole('option')).toHaveLength(81);
  });

  it('показує підказки «День», «Місяць», «Рік»', () => {
    render(<AgeSelect birth={emptyBirth} onChange={() => {}} />);

    expect(screen.getByRole('option', { name: 'День' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Місяць' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Рік' })).toBeInTheDocument();
  });

  it('показує вибрані значення', () => {
    render(
      <AgeSelect
        birth={{ day: '7', month: '3', year: '2000' }}
        onChange={() => {}}
      />
    );
    const [day, month, year] = screen.getAllByRole('combobox');

    expect(day).toHaveValue('7');
    expect(month).toHaveValue('3');
    expect(year).toHaveValue('2000');
  });

  it('викликає onChange для дня, місяця й року', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<AgeSelect birth={emptyBirth} onChange={onChange} />);
    const [day, month, year] = screen.getAllByRole('combobox');
    const someYear = String(new Date().getFullYear() - 5);

    await user.selectOptions(day, '5');
    await user.selectOptions(month, 'Березень');
    await user.selectOptions(year, someYear);

    expect(onChange).toHaveBeenCalledWith('day', '5');
    expect(onChange).toHaveBeenCalledWith('month', '2');
    expect(onChange).toHaveBeenCalledWith('year', someYear);
  });
});
