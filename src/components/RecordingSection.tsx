import { Mic, Square, Play, Pause, Save, Upload } from 'lucide-react';
import { useAudioRecorder } from '@/hooks/useAudioRecorder';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useEffect, forwardRef, useImperativeHandle } from 'react';

interface RecordingSectionProps {
  onTranscriptChange: (text: string) => void;
  onSave: () => void;
}

export interface RecordingSectionRef {
  getAudioBlob: () => Blob | null;
}

export const RecordingSection = forwardRef<RecordingSectionRef, RecordingSectionProps>(
  ({ onTranscriptChange, onSave }, ref) => {
    const {
      isRecording,
      audioBlob,
      audioUrl,
      startRecording,
      stopRecording,
      playRecording,
      pausePlayback,
      isPlaying,
      error: audioError,
    } = useAudioRecorder();

    const {
      transcript,
      isListening,
      startListening,
      stopListening,
      isSupported,
      error: speechError,
    } = useSpeechRecognition();

    useImperativeHandle(ref, () => ({
      getAudioBlob: () => audioBlob,
    }));

    useEffect(() => {
      onTranscriptChange(transcript);
    }, [transcript, onTranscriptChange]);

    const handleRecord = async () => {
      if (isRecording) {
        stopRecording();
        stopListening();
      } else {
        await startRecording();
        if (isSupported) {
          startListening();
        }
      }
    };

    const handleUpload = () => {
      // Create file input for upload
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'audio/*';
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          // TODO: Process uploaded audio file
          console.log('File uploaded:', file.name);
        }
      };
      input.click();
    };

    return (
      <div className="glass-card p-6 space-y-6">
        <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Mic className="w-5 h-5 text-primary" />
          Record Yourself
        </h2>

        {/* Main Record Button */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleRecord}
            className={`record-button ${isRecording ? 'recording' : ''}`}
            aria-label={isRecording ? 'Stop recording' : 'Start recording'}
          >
            {isRecording ? (
              <Square className="w-8 h-8 text-primary-foreground" fill="currentColor" />
            ) : (
              <Mic className="w-10 h-10 text-primary-foreground" />
            )}
          </button>

          {/* Waveform Animation */}
          {isRecording && (
            <div className="waveform">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="waveform-bar" />
              ))}
            </div>
          )}

          <span className="text-sm text-muted-foreground">
            {isRecording ? 'Recording...' : 'Tap to record'}
          </span>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={handleRecord}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              isRecording
                ? 'bg-destructive/20 text-destructive border border-destructive/50'
                : 'bg-muted text-foreground border border-border hover:border-primary/50'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="w-4 h-4" fill="currentColor" />
                Stop
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                Record
              </>
            )}
          </button>

          <button
            onClick={isPlaying ? pausePlayback : playRecording}
            disabled={!audioUrl}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground border border-border hover:border-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Play
              </>
            )}
          </button>

          <button
            onClick={onSave}
            disabled={!audioBlob || !transcript}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/20 text-success border border-success/50 hover:bg-success/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            Save
          </button>

          <button
            onClick={handleUpload}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground border border-border hover:border-primary/50 transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>

        {/* Error Messages */}
        {(audioError || speechError) && (
          <p className="text-destructive text-sm text-center">
            {audioError || speechError}
          </p>
        )}

        {!isSupported && (
          <p className="text-warning text-sm text-center">
            Speech recognition is not supported in this browser. Try Chrome or Edge.
          </p>
        )}
      </div>
    );
  }
);

RecordingSection.displayName = 'RecordingSection';
