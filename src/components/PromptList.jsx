import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import PromptItem from './PromptItem';

const PromptList = ({ prompts, onEdit, onDelete, selectedIds, onToggleSelect, onReorder, isDragEnabled, onFilter, onClone }) => {
  if (prompts.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        <p>No prompts found.</p>
        <p className="text-sm">Create a new one to get started!</p>
      </div>
    );
  }

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    onReorder(result.source.index, result.destination.index);
  };

  if (!isDragEnabled) {
    return (
      <div className="space-y-3">
        {prompts.map(prompt => (
          <PromptItem 
            key={prompt.id} 
            prompt={prompt} 
            onEdit={onEdit} 
            onClone={onClone}
            onDelete={onDelete}
            isSelected={selectedIds.includes(prompt.id)}
            onToggleSelect={onToggleSelect}
            onFilter={onFilter}
          />
        ))}
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="prompts">
        {(provided) => (
          <div 
            {...provided.droppableProps} 
            ref={provided.innerRef} 
            className="space-y-3"
          >
            {prompts.map((prompt, index) => (
              <Draggable key={prompt.id} draggableId={prompt.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <PromptItem 
                      prompt={prompt} 
                      onEdit={onEdit} 
                      onClone={onClone}
                      onDelete={onDelete}
                      isSelected={selectedIds.includes(prompt.id)}
                      onToggleSelect={onToggleSelect}
                      onFilter={onFilter}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default PromptList;
