import { defineArrayMember, defineField, defineType } from 'sanity';

const imageFields = [defineField({ name: 'alt', title: '이미지 설명', type: 'string', validation: r => r.required() })];
export const project = defineType({
  name: 'project', title: '프로젝트', type: 'document',
  initialValue: { category: 'brand', theme: 'motion', order: 0, videoSource: 'upload' },
  fields: [
    defineField({ name: 'title', title: '프로젝트 제목', type: 'string', validation: r => r.required() }),
    defineField({ name: 'category', title: '분류', type: 'string', options: { list: [{ title: '브랜드 영상', value: 'brand' }, { title: '미디어아트', value: 'art' }, { title: '프로젝션 맵핑', value: 'motion' }] }, validation: r => r.required() }),
    defineField({ name: 'subtitle', title: '클라이언트 / 작업 종류', type: 'string' }),
    defineField({ name: 'label', title: '커버 상단 문구', type: 'string' }),
    defineField({ name: 'description', title: '상세 설명', type: 'text', rows: 5 }),
    defineField({ name: 'closingNote', title: '상세창 하단 문구', type: 'text', rows: 3 }),
    defineField({ name: 'information', title: '프로젝트 정보', type: 'object', fields: [
      defineField({ name: 'type', title: '유형', type: 'string' }),
      defineField({ name: 'creativeDirection', title: '크리에이티브 디렉션', type: 'string' }),
      defineField({ name: 'concept', title: '콘셉트', type: 'string' }),
      defineField({ name: 'visualStyle', title: '비주얼 스타일', type: 'string' }),
      defineField({ name: 'technique', title: '제작 기법', type: 'string' }),
      defineField({ name: 'theme', title: '주제', type: 'string' }),
      defineField({ name: 'format', title: '포맷', type: 'string' }),
    ] }),
    defineField({ name: 'order', title: '표시 순서 (작은 숫자 우선)', type: 'number', validation: r => r.required().integer().min(0) }),
    defineField({ name: 'cover', title: '커버 이미지', type: 'image', options: { hotspot: true }, fields: imageFields }),
    defineField({ name: 'theme', title: '이미지가 없을 때 배경', type: 'string', options: { list: ['coke', 'sherpa', 'tree', 'motion'] } }),
    defineField({ name: 'videoSource', title: '영상 연결 방식', type: 'string', options: { layout: 'radio', list: [{ title: '영상 업로드', value: 'upload' }, { title: '외부 영상 파일 URL', value: 'url' }] } }),
    defineField({ name: 'video', title: '프로젝트 영상', type: 'file', options: { accept: 'video/mp4,video/webm' }, description: '기존 파일을 교체한 후 Publish를 누르면 사이트에 반영됩니다. MP4(H.264) 권장.', hidden: ({ document }) => document?.videoSource !== 'upload', validation: r => r.custom((value, context) => context.document?.videoSource === 'upload' && !value ? '영상을 업로드하거나 외부 URL 방식을 선택하세요.' : true).warning() }),
    defineField({ name: 'videoUrl', title: '외부 영상 파일 URL', type: 'url', description: '직접 재생 가능한 HTTPS MP4/WebM 주소를 입력하세요. YouTube/Vimeo 페이지 주소는 지원하지 않습니다.', hidden: ({ document }) => document?.videoSource !== 'url', validation: r => r.uri({ scheme: ['https'] }).custom((value, context) => context.document?.videoSource === 'url' && !value ? '영상 URL을 입력하세요.' : true) }),
    defineField({ name: 'gallery', title: '프로젝트 이미지 갤러리', type: 'array', of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: imageFields })] }),
  ],
  orderings: [{ title: '표시 순서', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'subtitle', media: 'cover' } },
});
