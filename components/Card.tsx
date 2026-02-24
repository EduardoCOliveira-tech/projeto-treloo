"use client";

import { useState, useRef, useEffect } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { CardType } from "@/types";
import { Edit2, Trash2, X, Check } from "lucide-react";

interface CardProps {
  card: CardType;
  index: number;
  listId: string;
  updateCard: (
    listId: string,
    cardId: string,
    title: string,
    description: string,
  ) => void;
  deleteCard: (listId: string, cardId: string) => void;
}

export default function Card({
  card,
  index,
  listId,
  updateCard,
  deleteCard,
}: CardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(card.title);
  const [editDesc, setEditDesc] = useState(card.description);

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editTitle.trim()) {
      updateCard(listId, card.id, editTitle.trim(), editDesc.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(card.title);
    setEditDesc(card.description);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-sm border border-indigo-500 flex flex-col gap-2 z-10 relative">
        <input
          ref={titleInputRef}
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Título..."
          className="font-medium text-slate-800 outline-none w-full"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") handleCancel();
          }}
        />
        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          placeholder="Descrição..."
          className="text-sm text-slate-600 outline-none resize-none w-full"
          rows={3}
        />
        <div className="flex items-center justify-end gap-1 mt-1">
          <button
            onClick={handleCancel}
            className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
            title="Cancelar"
          >
            <X size={16} />
          </button>
          <button
            onClick={handleSave}
            className="p-1.5 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-md transition-colors"
            title="Salvar"
          >
            <Check size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all cursor-grab active:cursor-grabbing ${
            snapshot.isDragging
              ? "shadow-lg ring-2 ring-indigo-500/20 rotate-2 scale-105 z-50"
              : ""
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-medium text-slate-800 break-words flex-1 text-sm leading-snug">
              {card.title}
            </h4>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                title="Editar cartão"
              >
                <Edit2 size={14} />
              </button>
              <button
                onClick={() => deleteCard(listId, card.id)}
                className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Excluir cartão"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
          {card.description && (
            <p className="text-xs text-slate-500 mt-2 line-clamp-3 break-words">
              {card.description}
            </p>
          )}
        </div>
      )}
    </Draggable>
  );
}
