import { KeyPath } from '../../keyPath';
import { Navigable } from '../base';

export class ArrayNavigator<T> extends Navigable<Array<T>> {
  navigate(currentPath: string): KeyPath<T[]>[] {
    // Array.map skips holes, but the queue needs a KeyPath for every index.
    const source = this.source;
    return Array.from({ length: source.length }, (_, key) =>
      this.generateKeyPath(currentPath, key, source[key]),
    );
  }

  protected buildPath(currentPath: string, key: number): string {
    return `${currentPath}[${key}]`;
  }
}
