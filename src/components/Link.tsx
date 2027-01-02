import type { ComponentProps } from "react";

/**
 * 사이트 안 링크(2027-01-02, next/link 대신). 브라우저 원래 이동이라 다음 쪽을 통째로 미리 그려 둘 수 있고(layout.tsx SPECULATION),
 * 뒤로 가면 떠난 화면이 그대로 돌아온다(bfcache). next/link는 보이는 링크마다 조각을 2~3번씩 미리 받고도,
 * 누른 뒤 다음 쪽을 스크립트로 처음부터 그려 느린 휴대폰에서 0.5~2.8초가 걸렸다.
 */
export default function Link(props: ComponentProps<"a">) {
  return <a {...props} />;
}
