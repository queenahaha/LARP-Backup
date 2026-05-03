import React, { useEffect, useRef } from 'react';
import { AppPhase } from '../types';

interface AudioManagerProps {
  phase: AppPhase;
  scriptId: number;
  isMicOn?: boolean;
}

export const AudioManager: React.FC<AudioManagerProps> = ({ phase, scriptId, isMicOn = false }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const targetSrcRef = useRef<string>(''); // 記住當前應該播放的音樂

  useEffect(() => {
    let targetSrc = '';

    // 1. 遊戲準備大廳 (尚未選角、無麥克風)
    if (phase === 'room_lobby') {
      targetSrc = '/audio/bgm_select.mp3';
    } 
    // 2. 閱讀【死者日記】階段 (無麥克風，純閱讀)
    else if (phase === 'diary_reveal') {
      targetSrc =  '/audio/bgm_reading.mp3' ;
    } 
    // 3. 投票與結局結算階段 (無麥克風)
    else if (['game_voting', 'game_ending'].includes(phase)) {
      targetSrc = '/audio/bgm_ending.mp3';
    }
    // 4. 🌟 所有允許開啟麥克風的階段，一律不放背景音樂，確保語音清晰！
    else if ([
      'character_preview', 
      'game_profile', 
      'mission_briefing', 
      'game_search', 
      'search_end', 
      'game_meeting', 
      'truth_revealed'
    ].includes(phase)) {
      targetSrc = ''; // 保持安靜
    }

    targetSrcRef.current = targetSrc;

    const audio = audioRef.current;
    if (!audio) return;

    // 如果該階段有設定音樂，就播放
    if (targetSrc) {
      if (!audio.src.endsWith(targetSrc)) {
        audio.src = targetSrc;
        audio.volume = 0.15;
        playAudio(audio);
      } else if (audio.paused) {
        playAudio(audio);
      }
    } 
    // 如果該階段沒有音樂 (targetSrc = '')，就立刻暫停並清空音軌
    else {
      audio.pause();
      audio.src = ''; 
    }
  }, [phase, scriptId]);

  // 監聽麥克風開關導致的瀏覽器音訊通道重置 (用以保護少數仍需播放音樂的極端情況)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !targetSrcRef.current) return;

    const timeout = setTimeout(() => {
      if (audio.paused && targetSrcRef.current) {
        console.log('[AudioManager] 嘗試恢復播放...');
        playAudio(audio);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [isMicOn]);

  const playAudio = (audio: HTMLAudioElement) => {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.warn('[AudioManager] 自動播放受阻：', error);
      });
    }
  };

  return (
    <audio 
      ref={audioRef} 
      id="game-bgm-player" 
      loop 
      style={{ display: 'none' }} 
      playsInline
    />
  );
};