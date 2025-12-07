import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Manual sidebar configuration for the Physical AI & Humanoid Robotics textbook
  textbookSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['intro'],
      link: {
        type: 'doc',
        id: 'intro',
      },
    },
    {
      type: 'category',
      label: 'ROS2: Robot Operating System',
      items: ['ros2/index'],
      link: {
        type: 'doc',
        id: 'ros2/index',
      },
    },
    {
      type: 'category',
      label: 'Gazebo: Simulation Environment',
      items: ['gazebo/index'],
      link: {
        type: 'doc',
        id: 'gazebo/index',
      },
    },
    {
      type: 'category',
      label: 'Isaac: NVIDIA Robotics Platform',
      items: ['isaac/index'],
      link: {
        type: 'doc',
        id: 'isaac/index',
      },
    },
    {
      type: 'category',
      label: 'Humanoids: Design and Control',
      items: ['humanoids/index'],
      link: {
        type: 'doc',
        id: 'humanoids/index',
      },
    },
    {
      type: 'category',
      label: 'VLA: Vision-Language-Action Models',
      items: ['vla/index'],
      link: {
        type: 'doc',
        id: 'vla/index',
      },
    },
    {
      type: 'category',
      label: 'Capstone Project',
      items: ['capstone/index'],
      link: {
        type: 'doc',
        id: 'capstone/index',
      },
    },
    {
      type: 'category',
      label: 'Assessments',
      items: ['assessments/index'],
      link: {
        type: 'doc',
        id: 'assessments/index',
      },
    },
    {
      type: 'category',
      label: 'Hardware Requirements',
      items: ['hardware-requirements/index'],
      link: {
        type: 'doc',
        id: 'hardware-requirements/index',
      },
    },
  ],
};

export default sidebars;
