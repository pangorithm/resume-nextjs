import { DateTime } from 'luxon';
import { IProject } from './IProject';
import { CommonRows } from '../common/CommonRow';
import { IRow } from '../common/IRow';
import Util from '../common/Util';
import { EmptyRowCol } from '../common';

export default function ProjectRow({ list }: { readonly list: IProject.Payload['list'] }) {
  return (
    <EmptyRowCol>
      {list.map((item, index) => (
        <CommonRows
          key={`${item.category}:${item.where}:${item.startedAt}:${item.title}`}
          payload={serialize(item)}
          index={index}
        />
      ))}
    </EmptyRowCol>
  );
}

function serialize(payload: IProject.Item): IRow.Payload {
  const DATE_FORMAT = Util.LUXON_DATE_FORMAT;
  const startedAt = DateTime.fromFormat(payload.startedAt, DATE_FORMAT.YYYY_LL).toFormat(
    DATE_FORMAT.YYYY_DOT_LL,
  );
  const title = (() => {
    if (payload.endedAt === payload.startedAt) return startedAt;
    if (payload.endedAt === undefined) return `${startedAt} ~ 현재`;

    const endedAt = DateTime.fromFormat(payload.endedAt, DATE_FORMAT.YYYY_LL).toFormat(
      DATE_FORMAT.YYYY_DOT_LL,
    );
    return `${startedAt} ~ ${endedAt}`;
  })();

  return {
    left: {
      title,
    },
    right: {
      title: payload.title,
      subTitle: `${payload.category} · ${payload.where}`,
      descriptions: payload.descriptions,
    },
  };
}
