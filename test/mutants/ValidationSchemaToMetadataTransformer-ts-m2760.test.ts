import { ValidationSchemaToMetadataTransformer } from '../../src/validation-schema/ValidationSchemaToMetadataTransformer';
import { ValidationSchema } from '../../src/validation-schema/ValidationSchema';

describe('ValidationSchemaToMetadataTransformer', () => {
  it('should create a metadata for every validation of a property', () => {
    const schema: ValidationSchema = {
      name: 'Article',
      properties: {
        title: [{ type: 'isString' }, { type: 'minLength', constraints: [5] }],
      },
    };

    const metadatas = new ValidationSchemaToMetadataTransformer().transform(schema);

    expect(metadatas).toHaveLength(2);
    expect(metadatas.map(m => [m.target, m.propertyName, m.type])).toEqual([
      ['Article', 'title', 'isString'],
      ['Article', 'title', 'minLength'],
    ]);
    expect(metadatas[1].constraints).toEqual([5]);
  });
});
