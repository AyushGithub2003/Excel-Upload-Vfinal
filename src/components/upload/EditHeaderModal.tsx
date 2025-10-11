import React from 'react';
import { Modal, TextInput, Button, Group } from '@mantine/core';

interface EditHeaderModalProps {
  opened: boolean;
  value: string;
  suggestion?: string | null;
  onChange: (v: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

const EditHeaderModal: React.FC<EditHeaderModalProps> = ({
  opened,
  value,
  suggestion,
  onChange,
  onSave,
  onCancel,
}) => {

  return (
    <Modal opened={opened} onClose={onCancel} title="Edit Header Name" centered>
      <TextInput
        label="Header Name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter column name"
        autoFocus
      />

      {suggestion && (
        <div className="modal-suggestion">
          Suggested:&nbsp;
          <span
            className="modal-suggestion-link"
            onClick={() => onChange(suggestion)}
          >
            {suggestion}
          </span>
        </div>
      )}

      <Group mt="md" justify="flex-end">
        <Button onClick={onSave}>Save</Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </Group>
    </Modal>
  );
};

export default EditHeaderModal;
