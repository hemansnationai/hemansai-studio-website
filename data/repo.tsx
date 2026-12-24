import type { FileTreeNode } from '@/components/ui/chatcn/file-tree';
import { FolderIcon } from '@/lib/chatcn-icons';

// Deeper folders open on GitHub.
const folder = <FolderIcon />;

/** The real top 2 levels of AI-Engineer-Headquarters on GitHub, read on 24 December 2026. */
export const repoTree: FileTreeNode[] = [
  { name: '0_Prep', children: [
    { name: '1_Python Prep.ipynb' },
    { name: '2_Python Functions.ipynb' },
  ] },
  { name: '1_Foundations of AI Engineering', children: [
    { name: '010_Machine Learning', icon: folder },
    { name: '011_Deep Learning', icon: folder },
    { name: '012_MLops end-to-end project', icon: folder },
    { name: '013_Project Lab', icon: folder },
    { name: '4_Python Hands-On', icon: folder },
    { name: '5_Python Hands-On', icon: folder },
    { name: '6_NumPy Pandas Hands-On', icon: folder },
    { name: '7_AI Ecosystem', icon: folder },
    { name: '8_Mathematics for AI', icon: folder },
    { name: '9_Mathematics for AI', icon: folder },
  ] },
  { name: '2_Mastering Large Language Models', children: [
    { name: '14_Transformer Architecture', icon: folder },
    { name: '15_How to Train LLMs', icon: folder },
    { name: '16_LLM Training Workflow Demo', icon: folder },
    { name: '17_LLM on Local and Project', icon: folder },
    { name: '18_Business Problems with LLMs and HuggingFace Inference', icon: folder },
    { name: '19_20_Cloud vs On-Prem and HQ query bot', icon: folder },
    { name: '21_Multimodal AI and Vision Models', icon: folder },
    { name: '22_23_Prompt Engineering', icon: folder },
    { name: '24_Vibe Coding', icon: folder },
    { name: '25_The Project Lab', icon: folder },
  ] },
  { name: '3_Retrieval-Augmented Generation (RAG)', children: [
    { name: '27_RAG Fundamentals and Workflow', icon: folder },
    { name: '28_Embeddings and Vector Databases', icon: folder },
    { name: '29_RAG Production', icon: folder },
    { name: '30_RAG Reranking', icon: folder },
    { name: '31_Project Lab', icon: folder },
    { name: 'README.md' },
  ] },
  { name: '4_Fine-Tuning', children: [
    { name: '33_34_Fine-tuning Fundamentals', icon: folder },
    { name: '35_Fine tuning evaluation', icon: folder },
    { name: '36_The Project Lab', icon: folder },
    { name: 'README.md' },
  ] },
  { name: '6_Agentic Workflows', children: [
    { name: '38_Agentic Workflow', icon: folder },
    { name: '39_ReAct Agent', icon: folder },
    { name: '40_Tool Calling', icon: folder },
    { name: 'README.md' },
  ] },
  { name: 'Build30', children: [
    { name: 'README.md' },
    { name: 'Season 1', icon: folder },
  ] },
  { name: 'README.md' },
  { name: 'ai-system-design-101', children: [
    { name: 'README.md' },
    { name: 'concepts', icon: folder },
    { name: 'inside-real-ai-products', icon: folder },
    { name: 'under-the-hood', icon: folder },
    { name: 'which-one-to-choose', icon: folder },
  ] },
  { name: 'workshop-webinar', children: [
    { name: 'workshops', icon: folder },
  ] },
  { name: 'youtube-code', children: [
    { name: 'Python Functions Every AI Engineer MUST Know [Masterclass]', icon: folder },
    { name: 'Python for AI Engineering', icon: folder },
    { name: 'README.md' },
  ] },
];
