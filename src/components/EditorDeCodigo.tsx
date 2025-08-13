'use client';

import React, { useState, useCallback } from 'react';
import { Editor } from '@monaco-editor/react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Copy, Check } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

interface EditorDeCodigoProps {
  initialCode: string;
  onCodeChange?: (code: string) => void;
  onRun?: (code: string) => Promise<string>;
  readOnly?: boolean;
  language?: string;
  height?: string;
  expectedOutput?: string;
}

const EditorDeCodigo: React.FC<EditorDeCodigoProps> = ({
  initialCode,
  onCodeChange,
  onRun,
  readOnly = false,
  language = 'typescript',
  height = '300px',
  expectedOutput
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCodeChange = useCallback((value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    onCodeChange?.(newCode);
  }, [onCodeChange]);

  const handleRun = async () => {
    if (!onRun) return;
    
    setIsRunning(true);
    try {
      const result = await onRun(code);
      setOutput(result);
    } catch (error) {
      setOutput(`Erro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
    onCodeChange?.(initialCode);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar código:', error);
    }
  };

  const monacoOptions = {
    theme: 'vs-dark',
    fontSize: 14,
    lineNumbers: 'on' as const,
    roundedSelection: false,
    scrollBeyondLastLine: false,
    readOnly,
    minimap: { enabled: false },
    wordWrap: 'on' as const,
    automaticLayout: true,
  };

  return (
    <div className="space-y-4">
      <Card className="p-0 overflow-hidden">
        {/* Header do Editor */}
        <div className="flex items-center justify-between p-4 border-b border-dark-border bg-dark-bg/50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-3 text-sm font-cyber text-gray-400">
              {language === 'typescript' ? 'TypeScript' : 'JavaScript'} Editor
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            {!readOnly && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="text-gray-400 hover:text-white"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="text-gray-400 hover:text-white"
                >
                  <RotateCcw size={16} />
                </Button>
              </>
            )}
            {onRun && (
              <Button
                variant="primary"
                size="sm"
                onClick={handleRun}
                isLoading={isRunning}
                disabled={isRunning}
              >
                <Play size={16} />
                {isRunning ? 'Executando...' : 'Executar'}
              </Button>
            )}
          </div>
        </div>

        {/* Editor */}
        <div className="relative">
          <Editor
            height={height}
            language={language}
            value={code}
            onChange={handleCodeChange}
            options={monacoOptions}
            theme="vs-dark"
            className="border-none"
          />
        </div>
      </Card>

      {/* Output */}
      {(output || expectedOutput) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card glow={!!output}>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
                <h4 className="text-sm font-cyber text-gray-300">Output</h4>
              </div>
              
              {/* Resultado da execução */}
              {output && (
                <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
                  <pre className="text-sm font-mono text-neon-green whitespace-pre-wrap">
                    {output}
                  </pre>
                </div>
              )}
              
              {/* Output esperado */}
              {expectedOutput && (
                <div>
                  <h5 className="text-xs font-cyber text-gray-400 mb-2">Output Esperado:</h5>
                  <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
                    <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap">
                      {expectedOutput}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default EditorDeCodigo;
