'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CategoryListItem } from './CategoryListItem';
import type { DraggableSyntheticListeners } from '@dnd-kit/core';

type Props = {
  id: string;
  name: string;
  log: string;
  count?: number;
  countLabel?: string;
  isEditing: boolean;
  editingName: string;
  onEditingNameChange: (value: string) => void;
  onStartEdit: () => void;
  onSave: () => void;
  onCancelEdit: () => void;
  onDelete: () => void;
  isSaving: boolean;
};

export function SortableCategoryListItem({ id, ...rest }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const typedListeners = listeners as DraggableSyntheticListeners;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <CategoryListItem
        {...rest}
        isDragging={isDragging}
        dragHandleAttributes={attributes}
        dragHandleListeners={typedListeners}
      />
    </div>
  );
}
