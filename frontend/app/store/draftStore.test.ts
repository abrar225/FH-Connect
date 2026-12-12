import { describe, it, expect, beforeEach } from 'vitest';
import { useDraftStore } from '../store/draftStore';

describe('draftStore', () => {
  beforeEach(() => {
    useDraftStore.setState(useDraftStore.getInitialState(), true);
  });

  it('should have correct initial state', () => {
    const store = useDraftStore.getState();
    expect(store.activeRoomId).toBeNull();
    expect(store.insights).toEqual([]);
    expect(store.transcriptions).toEqual([]);
    expect(store.drafts).toEqual([]);
  });

  it('should set room correctly', () => {
    const testRoom = 'test-room-123';
    useDraftStore.getState().enterRoom(testRoom);
    
    expect(useDraftStore.getState().activeRoomId).toBe(testRoom);
  });

  it('should add transcriptions', () => {
    const transcription = {
      id: '1',
      text: 'Hello world',
      speaker: 'Test User',
      timestamp: new Date().toISOString(),
    };
    useDraftStore.getState().addTranscription(transcription);
    
    expect(useDraftStore.getState().transcriptions).toHaveLength(1);
    expect(useDraftStore.getState().transcriptions[0].text).toBe('Hello world');
  });

  it('should add chat messages', () => {
    const message = {
      id: 'chat-1',
      senderId: 'user-1',
      senderName: 'User 1',
      text: 'Test message',
      timestamp: new Date().toISOString(),
    };
    useDraftStore.getState().addChatMessage(message);
    
    expect(useDraftStore.getState().chatMessages).toHaveLength(1);
    expect(useDraftStore.getState().chatMessages[0].text).toBe('Test message');
  });

  it('should clear room state on leaveRoom', () => {
    useDraftStore.getState().enterRoom('test-room');

    useDraftStore.getState().addTranscription({
      id: '1',
      text: 'Test',
      speaker: 'User',
      timestamp: new Date().toISOString(),
    });
    
    useDraftStore.getState().leaveRoom('test-room');
    
    const state = useDraftStore.getState();
    expect(state.activeRoomId).toBeNull();
    expect(state.chatMessages).toEqual([]);
    expect(state.transcriptions).toEqual([]);
  });

  it('should update report status', () => {
    const status = { status: 'processing', has_report: false };
    useDraftStore.getState().setReportStatus(status);
    
    expect(useDraftStore.getState().reportStatus).toEqual(status);
  });
});
