import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "src"> & { src: string };

// Use the same .dark selector as the page, even when the OS preference differs.
export default function ThemedImage({ src, alt, className = "", ...props }: Props) {
  return (
    <>
      <Image {...props} src={src} alt={alt} className={`${className} dark:hidden`} />
      <Image
        {...props}
        src={src.replace(/\.svg$/, "-dark.svg")}
        alt={alt}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
