"use client";

import { useState, useRef, useEffect } from "react";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import { ListType } from "@/types";
import Card from "./Card";
import { Plus, MoreHorizontal, Trash2, X } from "lucide-react";

interface ListProps {
  list: ListType;
  index: number;
  updateListTitle: (listId: string, newTitle: string) => void;
  deleteList: (listId: string) => void;
  addCard: (listId: string, title: string, description: string) => void;
  updateCard: (
    listId: string,
    cardId: string,
    title: string,
    description: string,
  ) => void;
  deleteCard: (listId: string, cardId: string) => void;
}

export default function List({
  list,
  index,
  updateListTitle,
  deleteList,
  addCard,
  updateCard,
  deleteCard,
}: ListProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(list.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardDesc, setNewCardDesc] = useState("");

  const titleInputRef = useRef<HTMLInputElement>(null);
  const newCardInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    if (isAddingCard && newCardInputRef.current) {
      newCardInputRef.current.focus();
    }
  }, [isAddingCard]);

  const handleTitleSubmit = () => {
    if (titleValue.trim()) {
      updateListTitle(list.id, titleValue.trim());
    } else {
      setTitleValue(list.title);
    }
    setIsEditingTitle(false);
  };

  const handleAddCardSubmit = () => {
    if (newCardTitle.trim()) {
      addCard(list.id, newCardTitle.trim(), newCardDesc.trim());
      setNewCardTitle("");
      setNewCardDesc("");
      setIsAddingCard(false);
    }
  };

  return (
    <Draggable draggableId={list.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`flex-shrink-0 w-80 bg-slate-100 rounded-2xl flex flex-col max-h-full shadow-sm border border-slate-200/60 transition-shadow ${
            snapshot.isDragging ? "shadow-xl ring-2 ring-indigo-500/20" : ""
          }`}
        >
          {/* List Header */}
          <div
            {...provided.dragHandleProps}
            className="p-4 flex items-center justify-between group cursor-grab active:cursor-grabbing rounded-t-2xl"
          >
            {isEditingTitle ? (
              <input
                ref={titleInputRef}
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={handleTitleSubmit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleTitleSubmit();
                  if (e.key === "Escape") {
                    setTitleValue(list.title);
                    setIsEditingTitle(false);
                  }
                }}
                className="font-semibold text-slate-800 bg-white px-2 py-1 rounded border-2 border-indigo-500 outline-none w-full mr-2"
              />
            ) : (
              <h3
                onClick={() => setIsEditingTitle(true)}
                className="font-semibold text-slate-800 px-2 py-1 cursor-text hover:bg-slate-200/50 rounded w-full mr-2 truncate"
              >
                {list.title}
              </h3>
            )}

            <button
              onClick={() => deleteList(list.id)}
              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-200 rounded-md opacity-0 group-hover:opacity-100 transition-all"
              title="Excluir lista"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {/* List Cards */}
          <Droppable droppableId={list.id} type="card">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`flex-1 overflow-y-auto px-3 min-h-[40px] transition-colors ${
                  snapshot.isDraggingOver ? "bg-slate-200/50" : ""
                }`}
              >
                <div className="flex flex-col gap-3 pb-3">
                  {list.cards.map((card, index) => (
                    <Card
                      key={card.id}
                      card={card}
                      index={index}
                      listId={list.id}
                      updateCard={updateCard}
                      deleteCard={deleteCard}
                    />
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>

          {/* Add Card Footer */}
          <div className="p-3 pt-0 mt-auto rounded-b-2xl">
            {isAddingCard ? (
              <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-2">
                <input
                  ref={newCardInputRef}
                  value={newCardTitle}
                  onChange={(e) => setNewCardTitle(e.target.value)}
                  placeholder="Título da tarefa..."
                  className="font-medium text-slate-800 outline-none placeholder:text-slate-400"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddCardSubmit();
                    if (e.key === "Escape") setIsAddingCard(false);
                  }}
                />
                <textarea
                  value={newCardDesc}
                  onChange={(e) => setNewCardDesc(e.target.value)}
                  placeholder="Descrição (opcional)..."
                  className="text-sm text-slate-600 outline-none resize-none placeholder:text-slate-400"
                  rows={2}
                />
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={handleAddCardSubmit}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                  >
                    Adicionar
                  </button>
                  <button
                    onClick={() => setIsAddingCard(false)}
                    className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAddingCard(true)}
                className="flex items-center gap-2 w-full p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 rounded-xl transition-colors font-medium text-sm"
              >
                <Plus size={18} />
                Adicionar um cartão
              </button>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
}
