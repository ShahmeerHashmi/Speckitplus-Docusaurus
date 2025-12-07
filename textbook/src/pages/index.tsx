import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Learning Physical AI & Robotics
          </Link>
        </div>
      </div>
    </header>
  );
}

function TextbookModules() {
  const modules = [
    {
      title: 'Introduction',
      description: 'Foundations of Physical AI and Humanoid Robotics',
      link: '/docs/intro'
    },
    {
      title: 'ROS2',
      description: 'Robot Operating System for communication and control',
      link: '/docs/ros2'
    },
    {
      title: 'Gazebo',
      description: 'Simulation environment for robot development',
      link: '/docs/gazebo'
    },
    {
      title: 'Isaac',
      description: 'NVIDIA robotics platform for AI-powered robots',
      link: '/docs/isaac'
    },
    {
      title: 'Humanoids',
      description: 'Design and control of humanoid robots',
      link: '/docs/humanoids'
    },
    {
      title: 'VLA',
      description: 'Vision-Language-Action models for robot perception',
      link: '/docs/vla'
    },
    {
      title: 'Capstone',
      description: 'Comprehensive project integrating all concepts',
      link: '/docs/capstone'
    },
    {
      title: 'Assessments',
      description: 'Quizzes and exercises for each module',
      link: '/docs/assessments'
    },
    {
      title: 'Hardware Requirements',
      description: 'Physical components and specifications',
      link: '/docs/hardware-requirements'
    }
  ];

  return (
    <section className={styles.modules}>
      <div className="container padding-vert--lg">
        <div className="row">
          <div className="col col--12">
            <Heading as="h2" className="text--center padding-bottom--lg">
              Textbook Modules
            </Heading>
          </div>
        </div>
        <div className="row">
          {modules.map((module, index) => (
            <div className="col col--4 padding-bottom--md" key={index}>
              <div className="card">
                <div className="card__body">
                  <Heading as="h3">{module.title}</Heading>
                  <p>{module.description}</p>
                  <div className="card__footer">
                    <Link className="button button--primary" to={module.link}>
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Physical AI & Humanoid Robotics Textbook`}
      description="Comprehensive guide to Physical AI and Humanoid Robotics">
      <HomepageHeader />
      <main>
        <TextbookModules />
      </main>
    </Layout>
  );
}
