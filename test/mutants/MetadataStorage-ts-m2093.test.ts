import { Contains } from '../../src/decorator/decorators';
import { getMetadataStorage } from '../../src/metadata/MetadataStorage';

describe('MetadataStorage inherited groups filter', () => {
  class MyClass {
    @Contains('hello', { groups: ['g1'] })
    title: string;
  }

  class MySubClass extends MyClass {}

  const titleMetadatasFor = (groups?: string[]) =>
    getMetadataStorage()
      .getTargetValidationMetadatas(MySubClass, '', true, false, groups)
      .filter(metadata => metadata.propertyName === 'title');

  it('should return inherited metadata whose group is requested', () => {
    const metadatas = titleMetadatasFor(['g1']);
    expect(metadatas.length).toEqual(1);
    expect(metadatas[0].groups).toEqual(['g1']);
  });

  it('should not return inherited metadata whose groups are not requested', () => {
    const metadatas = titleMetadatasFor(['g2']);
    expect(metadatas.length).toEqual(0);
  });
});
