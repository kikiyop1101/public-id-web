/** 폼이 압축해 오지만 서버에서도 막는 한 장 상한(제보·문의·견적) */
export const MAX_PHOTO_BYTES = 2 * 1024 * 1024
/** 문의·견적 신청 한 건에 붙는 사진 수 */
export const LEAD_PHOTO_MAX = 5

export const PHOTO_MARK = '[현장 사진]'
/** 신청 글 끝에 붙는 한 줄 — 사진은 글 다음에 따로 올라가므로, 못 받은 경우를 담당자가 알 수 있게 적는다. */
export const photoLine = (count: number) => `${PHOTO_MARK} ${count}장 고르심 (관리자 화면에 안 보이면 받지 못한 것입니다)`

/** 내용 검사 — 폼이 JPEG 로 다시 만들어 보내므로 첫 3바이트(FF D8 FF)가 아니면 사진이 아닌 파일이다. */
export async function isJpeg(file: File): Promise<boolean> {
  const head = new Uint8Array(await file.slice(0, 3).arrayBuffer())
  return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff
}

/** 사진을 캔버스로 재인코딩 — 용량 압축 + EXIF(위치·기기정보) 제거를 한 번에. */
export async function compressPhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.82),
  )
  if (!blob) return file
  return new File([blob], 'photo.jpg', { type: 'image/jpeg' })
}
