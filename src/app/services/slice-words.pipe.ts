import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sliceWords'
})
export class SliceWordsPipe implements PipeTransform {

  transform(value: string, maxWords: number): string {
    if (!value) return '';
    const words = value.split(/\s+/);
    if (words.length <= maxWords) return value;
    return words.slice(0, maxWords).join(' ') + '...';
  }

}
