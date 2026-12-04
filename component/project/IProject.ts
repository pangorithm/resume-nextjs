import { IRow } from '../common/IRow';
import { ICommon } from '../common/ICommon';

export declare namespace IProject {
  /**
   * ### Sample Rendering
   *
   * ![image](https://user-images.githubusercontent.com/8033320/78034257-726f1480-73a2-11ea-9bbe-fc9bde4551d1.png)
   *
   * @example https://github.com/uyu423/resume-nextjs/blob/master/payload/project.ts
   */
  export interface Payload extends ICommon.Payload {
    /** ### 프로젝트 리스트 */
    readonly list: readonly Item[];
  }

  export interface Item {
    /** ### 프로젝트 제목 */
    readonly title: string;

    readonly category: '업무' | '개인' | '교육';

    readonly where: string;

    /**
     * ### 프로젝트 시작일
     *
     * @format YYYY-MM
     * @example "2018-02"
     */
    readonly startedAt: string;

    /**
     * ### 프로젝트 종료일
     *
     * @format YYYY-MM
     * @example "2021-02"
     * @description 진행 중이면 생략한다. 시작 월과 같으면 한 번만 표시한다.
     */
    readonly endedAt?: string;

    /**
     * ### 프로젝트 설명
     */
    readonly descriptions: IRow.Description[];

    /**
     * ### 하이퍼 링크
     *
     * @description 해당 필드가 not null 이면 title 전체가 `<a href>` 태그로 감싸진다.
     */
    readonly link?: string;
  }
}
