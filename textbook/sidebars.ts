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
      items: [
        'intro',
        'intro/foundations'
      ],
      link: {
        type: 'doc',
        id: 'intro',
      },
    },
    {
      type: 'category',
      label: 'ROS2: Robot Operating System',
      items: [
        'ros2/index',
        'ros2/installation-setup',
        'ros2/core-components',
        'ros2/communication-patterns'
      ],
      link: {
        type: 'doc',
        id: 'ros2/index',
      },
    },
    {
      type: 'category',
      label: 'Gazebo: Simulation Environment',
      items: [
        'gazebo/index',
        'gazebo/installation-setup',
        'gazebo/world-design',
        'gazebo/robot-modeling'
      ],
      link: {
        type: 'doc',
        id: 'gazebo/index',
      },
    },
    {
      type: 'category',
      label: 'Isaac: NVIDIA Robotics Platform',
      items: [
        'isaac/index',
        'isaac/installation-setup',
        'isaac/isaac-sim',
        'isaac/isaac-ros'
      ],
      link: {
        type: 'doc',
        id: 'isaac/index',
      },
    },
    {
      type: 'category',
      label: 'Humanoids: Design and Control',
      items: [
        'humanoids/index',
        'humanoids/design-principles',
        'humanoids/kinematics-motion',
        'humanoids/dynamics-control'
      ],
      link: {
        type: 'doc',
        id: 'humanoids/index',
      },
    },
    {
      type: 'category',
      label: 'VLA: Vision-Language-Action Models',
      items: [
        'vla/index',
        'vla/architecture-models',
        'vla/technical-implementation',
        'vla/data-training'
      ],
      link: {
        type: 'doc',
        id: 'vla/index',
      },
    },
    {
      type: 'category',
      label: 'Capstone Project',
      items: [
        'capstone/index',
        'capstone/system-architecture',
        'capstone/design-considerations',
        'capstone/project-ideas'
      ],
      link: {
        type: 'doc',
        id: 'capstone/index',
      },
    },
    {
      type: 'category',
      label: 'Assessments',
      items: [
        'assessments/index',
        'assessments/assessment-types',
        'assessments/evaluation-criteria'
      ],
      link: {
        type: 'doc',
        id: 'assessments/index',
      },
    },
    {
      type: 'category',
      label: 'Hardware Requirements',
      items: [
        'hardware-requirements/index',
        'hardware-requirements/computing-platforms',
        'hardware-requirements/actuator-technologies'
      ],
      link: {
        type: 'doc',
        id: 'hardware-requirements/index',
      },
    },
  ],
};

export default sidebars;
