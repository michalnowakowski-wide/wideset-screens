import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';

import { Banner } from './Banner';
import { Button } from './button/Button';
import { Dialog } from './Dialog';
import { TextField } from './TextField';

const meta: Meta<typeof Dialog> = {
  title: 'Components (Deprecated)/Dialog',
  component: Dialog,
  argTypes: {},
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const Default = () => {
  return (
    <div>
      <Banner variant="notice" className="mb-4">
        Dialog is not in Figma yet. Created because needed by other components.
      </Banner>
      <Dialog>
        <Dialog.Trigger asChild>
          <Button>Edit Profile</Button>
        </Dialog.Trigger>
        <Dialog.Container className="sm:max-w-96">
          <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
              {`Make changes to your profile here. Click save when you're done.`}
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Content className="grid gap-4">
            <TextField label="Name" />
            <TextField label="Username" />
          </Dialog.Content>
          <Dialog.Footer>
            <Button type="submit">Save changes</Button>
          </Dialog.Footer>
        </Dialog.Container>
      </Dialog>
    </div>
  );
};

export const ControlledProgramatically = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Edit Profile</Button>
      <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <Dialog.Container className="sm:max-w-96">
          <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
              {`Make changes to your profile here. Click save when you're done.`}
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Content className="grid gap-4">
            <TextField label="Name" />
            <TextField label="Username" />
          </Dialog.Content>
          <Dialog.Footer>
            <Button type="submit">Save changes</Button>
          </Dialog.Footer>
        </Dialog.Container>
      </Dialog>
    </div>
  );
};

export const WithLongContent = () => {
  return (
    <div>
      <Banner variant="notice" className="mb-4">
        Dialog is not in Figma yet. Created because needed by other components.
      </Banner>
      <Dialog>
        <Dialog.Trigger asChild>
          <Button>Edit Profile</Button>
        </Dialog.Trigger>
        <Dialog.Container className="sm:max-w-96">
          <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
              {`Make changes to your profile here. Click save when you're done.`}
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Content>
            <div className="grid gap-4">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus laboriosam quod,
                commodi dignissimos voluptatum quia accusantium iste sunt voluptates, fugiat odio
                eligendi id, numquam suscipit! Voluptatem fugit sunt illo vero, quibusdam a nemo vel
                saepe voluptates mollitia minima quaerat repellendus tempora culpa itaque temporibus
                quod, suscipit iusto, modi quos consectetur?
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus laboriosam quod,
                commodi dignissimos voluptatum quia accusantium iste sunt voluptates, fugiat odio
                eligendi id, numquam suscipit! Voluptatem fugit sunt illo vero, quibusdam a nemo vel
                saepe voluptates mollitia minima quaerat repellendus tempora culpa itaque temporibus
                quod, suscipit iusto, modi quos consectetur?
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus laboriosam quod,
                commodi dignissimos voluptatum quia accusantium iste sunt voluptates, fugiat odio
                eligendi id, numquam suscipit! Voluptatem fugit sunt illo vero, quibusdam a nemo vel
                saepe voluptates mollitia minima quaerat repellendus tempora culpa itaque temporibus
                quod, suscipit iusto, modi quos consectetur?
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus laboriosam quod,
                commodi dignissimos voluptatum quia accusantium iste sunt voluptates, fugiat odio
                eligendi id, numquam suscipit! Voluptatem fugit sunt illo vero, quibusdam a nemo vel
                saepe voluptates mollitia minima quaerat repellendus tempora culpa itaque temporibus
                quod, suscipit iusto, modi quos consectetur?
              </p>
            </div>
          </Dialog.Content>
          <Dialog.Footer>
            <Button type="submit">Confirm</Button>
          </Dialog.Footer>
        </Dialog.Container>
      </Dialog>
    </div>
  );
};
