
import * as React from "react";
import { useStableCallback } from "../../../lib/useStableCallback";
import { useIsoLayoutEffect } from "../../../lib/useIsoLayoutEffect";
import { BaseUIComponentProps } from "../../utils/types";
import type { StateAttributesMapping } from "../../utils/getStateAttributesProps";
import { useRenderElement } from "../../utils/useRenderElement";
import { useAvatarRootContext } from "../root/AvatarRootContext";
import type { AvatarRoot } from "../root/AvatarRoot";
import { avatarStateAttributesMapping } from "../root/stateAttributesMapping";
import { useOpenChangeComplete } from "../../utils/useOpenChangeComplete";
import { transitionStatusMapping } from "../../utils/stateAttributesMapping";
import {
  type TransitionStatus,
  useTransitionStatus,
} from "../../utils/useTransitionStatus";
import {
  useImageLoadingStatus,
  ImageLoadingStatus,
} from "./useImageLoadingStatus";

const stateAttributesMapping: StateAttributesMapping<AvatarImage.State> = {
  ...avatarStateAttributesMapping,
  ...transitionStatusMapping,
};

/**
 * The image to be displayed in the avatar.
 * Renders an `<img>` element.
 *
 * Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
 */
export const AvatarImage = React.forwardRef(function AvatarImage(
  componentProps: AvatarImage.Props,
  forwardedRef: React.ForwardedRef<HTMLImageElement>,
) {
  const {
    className,
    render,
    onLoadingStatusChange: onLoadingStatusChangeProp,
    referrerPolicy,
    crossOrigin,
    ...elementProps
  } = componentProps;

  const context = useAvatarRootContext();
  // Inside the AvatarImage component
  const srcProp = componentProps.src;

  // `Blob` does not exist in every runtime (e.g. some SSR/edge environments), so guard it.
  // `src` is widened to `unknown` because the DOM typings of `<img src>` only allow strings.
  const srcValue: unknown = srcProp;
  const srcBlob = typeof Blob !== "undefined" && srcValue instanceof Blob ? srcValue : null;

  // Create a stable URL if src is a Blob
  const srcString = React.useMemo(() => {
    if (srcBlob) {
      return URL.createObjectURL(srcBlob);
    }
    return typeof srcProp === "string" ? srcProp : "";
  }, [srcBlob, srcProp]);

  const imageLoadingStatus = useImageLoadingStatus(srcString, {
    referrerPolicy,
    crossOrigin,
  });

  // Important: If you use createObjectURL, you should revoke it
  // in a useEffect to avoid memory leaks.
  React.useEffect(() => {
    return () => {
      if (srcBlob) {
        URL.revokeObjectURL(srcString);
      }
    };
  }, [srcBlob, srcString]);
  const isVisible = imageLoadingStatus === "loaded";
  const { mounted, transitionStatus, setMounted } =
    useTransitionStatus(isVisible);

  const imageRef = React.useRef<HTMLImageElement | null>(null);

  const handleLoadingStatusChange = useStableCallback(
    (status: ImageLoadingStatus) => {
      onLoadingStatusChangeProp?.(status);
      context.setImageLoadingStatus(status);
    },
  );

  useIsoLayoutEffect(() => {
    if (imageLoadingStatus !== "idle") {
      handleLoadingStatusChange(imageLoadingStatus);
    }
  }, [imageLoadingStatus, handleLoadingStatusChange]);

  const state: AvatarImage.State = {
    imageLoadingStatus,
    transitionStatus,
  };

  useOpenChangeComplete({
    open: isVisible,
    ref: imageRef,
    onComplete() {
      if (!isVisible) {
        setMounted(false);
      }
    },
  });

  const element = useRenderElement("img", componentProps, {
    state,
    ref: [forwardedRef, imageRef],
    props: elementProps,
    stateAttributesMapping,
    enabled: mounted,
  });

  if (!mounted) {
    return null;
  }

  return element;
});

export interface AvatarImageState extends AvatarRoot.State {
  transitionStatus: TransitionStatus;
}

export interface AvatarImageProps extends BaseUIComponentProps<
  "img",
  AvatarImage.State
> {
  /**
   * Callback fired when the loading status changes.
   */
  onLoadingStatusChange?: ((status: ImageLoadingStatus) => void) | undefined;
}

export namespace AvatarImage {
  export type State = AvatarImageState;
  export type Props = AvatarImageProps;
}
