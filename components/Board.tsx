"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from "uuid";
import { ListType, CardType } from "@/types";
import List from "./List";
import { Plus } from "lucide-react";

const INITIAL_DATA: ListType[] = [
  {
    id: "list-1",
    title: "Ideias",
    cards: [
      {
        id: "card-1",
        title: "Aprender React",
        description: "Estudar hooks e componentes funcionais.",
      },
      {
        id: "card-2",
        title: "Criar um Kanban",
        description: "Usar @hello-pangea/dnd para drag and drop.",
      },
    ],
  },
  {
    id: "list-2",
    title: "A Fazer",
    cards: [
      {
        id: "card-3",
        title: "Configurar Tailwind",
        description: "Adicionar estilos base e utilitários.",
      },
    ],
  },
  {
    id: "list-3",
    title: "Em Andamento",
    cards: [],
  },
  {
    id: "list-4",
    title: "Concluído",
    cards: [],
  },
];

export default function Board() {
  const [lists, setLists] = useState<ListType[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("kanban-board");
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLists(JSON.parse(saved));
      } catch (e) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLists(INITIAL_DATA);
      }
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLists(INITIAL_DATA);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("kanban-board", JSON.stringify(lists));
    }
  }, [lists, isLoaded]);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === "list") {
      const newLists = Array.from(lists);
      const [removed] = newLists.splice(source.index, 1);
      newLists.splice(destination.index, 0, removed);
      setLists(newLists);
      return;
    }

    const sourceListIndex = lists.findIndex(
      (list) => list.id === source.droppableId,
    );
    const destListIndex = lists.findIndex(
      (list) => list.id === destination.droppableId,
    );

    const sourceList = lists[sourceListIndex];
    const destList = lists[destListIndex];

    const sourceCards = Array.from(sourceList.cards);
    const destCards =
      source.droppableId === destination.droppableId
        ? sourceCards
        : Array.from(destList.cards);

    const [removedCard] = sourceCards.splice(source.index, 1);
    destCards.splice(destination.index, 0, removedCard);

    const newLists = Array.from(lists);
    newLists[sourceListIndex] = { ...sourceList, cards: sourceCards };
    if (source.droppableId !== destination.droppableId) {
      newLists[destListIndex] = { ...destList, cards: destCards };
    }

    setLists(newLists);
  };

  const addList = () => {
    const newList: ListType = {
      id: `list-${uuidv4()}`,
      title: "Nova Lista",
      cards: [],
    };
    setLists([...lists, newList]);
  };

  const updateListTitle = (listId: string, newTitle: string) => {
    setLists(
      lists.map((list) =>
        list.id === listId ? { ...list, title: newTitle } : list,
      ),
    );
  };

  const deleteList = (listId: string) => {
    setLists(lists.filter((list) => list.id !== listId));
  };

  const addCard = (listId: string, title: string, description: string) => {
    const newCard: CardType = {
      id: `card-${uuidv4()}`,
      title,
      description,
    };
    setLists(
      lists.map((list) => {
        if (list.id === listId) {
          return { ...list, cards: [...list.cards, newCard] };
        }
        return list;
      }),
    );
  };

  const updateCard = (
    listId: string,
    cardId: string,
    title: string,
    description: string,
  ) => {
    setLists(
      lists.map((list) => {
        if (list.id === listId) {
          return {
            ...list,
            cards: list.cards.map((card) =>
              card.id === cardId ? { ...card, title, description } : card,
            ),
          };
        }
        return list;
      }),
    );
  };

  const deleteCard = (listId: string, cardId: string) => {
    setLists(
      lists.map((list) => {
        if (list.id === listId) {
          return {
            ...list,
            cards: list.cards.filter((card) => card.id !== cardId),
          };
        }
        return list;
      }),
    );
  };

  if (!isLoaded) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="all-lists" direction="horizontal" type="list">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="flex gap-6 h-full items-start"
          >
            {lists.map((list, index) => (
              <List
                key={list.id}
                list={list}
                index={index}
                updateListTitle={updateListTitle}
                deleteList={deleteList}
                addCard={addCard}
                updateCard={updateCard}
                deleteCard={deleteCard}
              />
            ))}
            {provided.placeholder}

            <button
              onClick={addList}
              className="flex-shrink-0 w-80 bg-white/20 hover:bg-white/30 text-white transition-colors duration-200 rounded-xl p-4 flex items-center justify-center gap-2 font-medium border border-white/10 shadow-sm"
            >
              <Plus size={20} />
              Adicionar Nova Lista
            </button>
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
