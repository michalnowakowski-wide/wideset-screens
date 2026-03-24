import { render, screen, waitFor } from '@testing-library/react';
import SvgBugReport from 'src/icons/BugReport';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Avatar } from './Avatar';

describe('Avatar', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render single avatar', () => {
    render(<Avatar initials="WD" />);

    expect(screen.getByText('WD')).toBeInTheDocument();
  });

  it('should render avatars in group', () => {
    render(
      <Avatar.Group data-testid="avatar-group">
        <Avatar initials="WD" />
        <Avatar initials="WD1" />
      </Avatar.Group>,
    );

    const avatarGroup = screen.getByTestId('avatar-group');

    expect(avatarGroup.children).toHaveLength(2);
    expect(avatarGroup).toHaveTextContent('WD');
    expect(avatarGroup).toHaveTextContent('WD1');
  });

  it('should render more count', () => {
    render(
      <Avatar.Group maxCount={2} data-testid="avatar-group">
        <Avatar initials="WD" />
        <Avatar initials="WD1" />
        <Avatar initials="WD2" />
      </Avatar.Group>,
    );

    const avatarGroup = screen.getByTestId('avatar-group');

    expect(avatarGroup.children).toHaveLength(3);
    expect(avatarGroup).toHaveTextContent('WD');
    expect(avatarGroup).toHaveTextContent('WD1');
    expect(avatarGroup).not.toHaveTextContent('WD2');
    expect(avatarGroup).toHaveTextContent('+1');
  });

  it('should render fallback when second image fails to load', async () => {
    let imageCount = 0;
    const OriginalImage = window.Image;

    window.Image = function MockImage() {
      const shouldLoad = imageCount++ === 0;
      const img = new OriginalImage();

      setTimeout(() => {
        if (shouldLoad) {
          if (img.onload) img.onload(new Event('load') as Event);
          img.dispatchEvent(new Event('load'));
        } else {
          if (img.onerror) img.onerror(new Event('error') as Event);
          img.dispatchEvent(new Event('error'));
        }
      }, 0);

      return img;
    } as unknown as typeof Image;

    render(
      <Avatar.Group>
        <Avatar src="https://images.com/photo-1.jpg" fallback="WD1" />
        <Avatar src="https://images.com/photo-2.jpg" fallback="WD2" />
      </Avatar.Group>,
    );

    await waitFor(
      () => {
        const images = screen.getAllByRole('img');
        expect(images).toHaveLength(1);
        expect(images[0]).toHaveAttribute('src', 'https://images.com/photo-1.jpg');

        expect(screen.getByText('WD2')).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it('should match snapshot for default avatar', () => {
    const { container } = render(<Avatar initials="WD" />);
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for square avatar', () => {
    const { container } = render(<Avatar initials="WD" shape="square" />);
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for avatar with Icon', () => {
    const { container } = render(<Avatar Icon={<SvgBugReport />} />);
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for avatar in group', () => {
    const { container } = render(
      <Avatar.Group>
        <Avatar initials="WD" />
        <Avatar initials="WD1" />
        <Avatar initials="WD2" />
      </Avatar.Group>,
    );
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for avatar with status', () => {
    const { container } = render(
      <Avatar.Group size="xs">
        <Avatar status="online" />
        <Avatar status="offline" />
        <Avatar status="unavailable" />
      </Avatar.Group>,
    );
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for collapsed avatar in group', () => {
    const { container } = render(
      <Avatar.Group maxCount={2}>
        <Avatar initials="WD" />
        <Avatar initials="WD1" />
        <Avatar initials="WD2" />
      </Avatar.Group>,
    );
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for avatar in grid layout', () => {
    const { container } = render(
      <div className="max-w-24">
        <Avatar.Group size="md" layout="grid">
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
        </Avatar.Group>
      </div>,
    );
    expect(container).toMatchSnapshot();
  });
});
