import React, {useMemo, useRef, useCallback} from 'react';
import {loadChatConversation} from '../../services';
import {getCurrentChatAuthUid} from '../../services/firestoreChatCore';
import {
  ChatMessageDoc,
  EConversationRole,
  IConversation,
} from '../../types';

type Props = {
  sendMessage: (conversation: IConversation) => void;
  lastMessage: ChatMessageDoc | undefined;
};

export const useController = ({lastMessage, sendMessage}: Props) => {
  const [loading, setLoading] = React.useState(true);
  const [chatConversation, setChatConversation] = React.useState<
    Record<string, IConversation>
  >({});
  const [selectedCategory, setSelectedCategory] =
    React.useState<IConversation>();

  const [showCategories, setShowCategories] = React.useState(false);
  const [lastSeenMessageId, setLastSeenMessageId] = React.useState(
    lastMessage?.id
  );
  if (lastMessage?.id !== lastSeenMessageId) {
    setLastSeenMessageId(lastMessage?.id);
    setShowCategories(false);
  }

  const userUID = getCurrentChatAuthUid();
  const isWaitingForReply = lastMessage?.userUID === userUID;

  if (
    !showCategories &&
    ((Boolean(lastMessage?.conversation?.id) &&
      !lastMessage?.conversation?.resolvedIds?.length) ||
      isWaitingForReply)
  ) {
    setShowCategories(true);
  }

  const sliderRef = useRef<any>();

  // Object.entries gives us the map key (the node's id) alongside each value,
  // so we stamp it onto the object here rather than mutating state on fetch.
  const conversations = useMemo(
    () =>
      Object.entries(chatConversation)
        .map(([id, node]) => ({...node, id}))
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [chatConversation]
  );

  // O(1) lookup by id, built from the id-stamped array above.
  const conversationsById = useMemo(() => {
    return conversations.reduce<Record<string, IConversation>>((acc, node) => {
      acc[node.id] = node;
      return acc;
    }, {});
  }, [conversations]);

  // Top-level category nodes (role === CATEGORY), not "everything but categories".
  let categories = useMemo(() => {
    if (lastMessage?.conversation?.id && !showCategories) {
      return [];
    }
    return conversations
      .filter((c) => c.role === EConversationRole.CATEGORY)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [conversations, lastMessage, showCategories]);

  // Look up resolved nodes by id via the lookup map above.
  const resolvedItems = useMemo(() => {
    let resolvedIds = showCategories
      ? undefined
      : lastMessage?.conversation?.resolvedIds;

    if (!resolvedIds && selectedCategory) {
      resolvedIds = selectedCategory?.resolvedIds;
    }

    return resolvedIds?.map((id) => conversationsById[id]).filter(Boolean);
  }, [selectedCategory, conversationsById, lastMessage, showCategories]);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      const chatConversation = await loadChatConversation();
      setLoading(false);
      setChatConversation(chatConversation as Record<string, IConversation>);
    })();
  }, []);

  // Default to the first category (by sortOrder) once categories are available,
  // but don't override a selection the user already made.
  React.useEffect(() => {
    if (!selectedCategory && categories.length > 0) {
      setSelectedCategory(categories[0]);
    }
  }, [categories, selectedCategory]);

  const onSelectCategory = (category: IConversation) => {
    setSelectedCategory(category);
  };

  const onBackToCategories = () => {
    setShowCategories(true);
  };

  const onSelectMessage = (conversation: IConversation) => {
    setShowCategories(false);
    sliderRef?.current?.close();
    sendMessage(conversation);
  };

  return {
    loading,
    categories,
    selectedCategory,
    onSelectCategory,
    onBackToCategories,
    onSelectMessage,
    resolvedItems,
    sliderRef,
    isWaitingForReply,
  };
};
