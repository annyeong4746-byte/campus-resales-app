import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../components/Button/Button';

describe('Button (contracts/Button.contract.md)', () => {
  it('기본은 Main Action · Medium · type="button" · 아이콘 있음', () => {
    render(<Button label="빌려주기" />);
    const button = screen.getByRole('button', { name: '빌려주기' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.className).toContain('main');
    expect(button.className).toContain('medium');
    expect(button.className).toContain('Label-Strong-Small');
    expect(button.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it.each(['main', 'alternative', 'outlined', 'text', 'danger'] as const)('Type=%s 클래스를 붙인다', (variant) => {
    render(<Button label="확인" variant={variant} />);
    expect(screen.getByRole('button', { name: '확인' }).className).toContain(variant);
  });

  it('Large는 Label/Strong/Default 글자', () => {
    render(<Button label="거래하기" size="large" />);
    expect(screen.getByRole('button', { name: '거래하기' }).className).toContain('Label-Strong-Default');
  });

  it('Disabled는 네이티브 disabled라 눌러도 반응하지 않는다', async () => {
    const onClick = vi.fn<() => void>();
    render(<Button label="빌려주기" disabled onClick={onClick} />);
    const button = screen.getByRole('button', { name: '빌려주기' });
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('showIcon=false면 아이콘 없음', () => {
    render(<Button label="닫기" showIcon={false} />);
    expect(screen.getByRole('button', { name: '닫기' }).querySelector('[aria-hidden="true"]')).toBeNull();
  });
});
