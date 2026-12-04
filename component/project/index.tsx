import { PropsWithChildren } from 'react';
import ProjectRow from './row';
import { CommonSection } from '../common/CommonSection';
import { IProject } from './IProject';
import { PreProcessingComponent } from '../common/PreProcessingComponent';

type Payload = IProject.Payload;

export const Project = {
  Component: ({ payload }: PropsWithChildren<{ payload: Payload }>) => {
    return PreProcessingComponent<Payload>({
      payload,
      component: Component,
    });
  },
};

function Component({ payload }: PropsWithChildren<{ payload: Payload }>) {
  const list = [...payload.list].sort((a, b) => {
    const byStart = b.startedAt.localeCompare(a.startedAt);
    if (byStart !== 0) return byStart;

    if (a.endedAt === b.endedAt) return 0;
    if (a.endedAt === undefined) return -1;
    if (b.endedAt === undefined) return 1;
    return b.endedAt.localeCompare(a.endedAt);
  });

  return (
    <CommonSection title="주요 프로젝트">
      <p className="text-muted">시작 월 기준 · 최신순 (병행 활동 포함)</p>
      <ProjectRow list={list} />
    </CommonSection>
  );
}
