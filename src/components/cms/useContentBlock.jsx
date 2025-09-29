import React from "react";
import { ContentBlock } from "@/api/entities";

export default function useContentBlock(page, area, defaultValue = "") {
  const [value, setValue] = React.useState(defaultValue);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      const blocks = await ContentBlock.filter({ page, area, is_visible: true }, "order");
      if (!mounted) return;
      if (blocks && blocks.length > 0) {
        const b = blocks[0];
        setValue(b?.content ?? defaultValue);
      } else {
        setValue(defaultValue);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [page, area, defaultValue]);

  return value;
}