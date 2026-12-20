import { format } from 'date-fns/format';
import { parseISO } from 'date-fns/parseISO';

export const formatDate = (date) => {
  if (typeof date !== 'string' || !date) {
    return '';
  }
  const dateWithoutZ = date.endsWith('Z') ? date.slice(0, -1) : date;
  return format(parseISO(dateWithoutZ), 'd LLL yyyy');
};
