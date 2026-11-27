'use client';

import { useEffect, useRef, useState } from 'react';

import { AspectRatio } from '@/shared/ui/aspect-ratio';
import { Button, buttonClassName } from '@/shared/ui/button';
import { ButtonGroup } from '@/shared/ui/button-group';
import { Dialog, DialogBody, DialogFooter, DialogHeader, DialogPopup } from '@/shared/ui/dialog';
import { ArrowLeftIcon, ArrowRightIcon } from '@/shared/ui/icons';
import { Item, ItemList } from '@/shared/ui/item';

import styles from './Certificates.module.css';

export type CertificateItem = {
  /** "01" */
  num: string;
  name: string;
  issuer: string;
  year: string;
  /** Where to verify it; empty: no "Verify online" */
  url: string;
  /** "[ISSUER] · [YEAR]" */
  meta: string;
  /** "Verify certificate 01: …" */
  verifyLabel: string;
  /** The dialog's label: "Cert. 01 · issuer · year" */
  fileLabel: string;
  /** Under the scan: "name — issuer" */
  caption: string;
};

type CertificatesProps = {
  items: CertificateItem[];
  labels: {
    verify: string;
    close: string;
    others: string;
    prev: string;
    next: string;
    online: string;
  };
};

/**
 * The certificates (About page design, Education): static kit Items — the number, the name, issuer
 * and year, "Verify" — each opening the certificate in a kit Dialog: its scan (A4 landscape),
 * Prev / Next and "Verify online ↗" (new tab).
 *
 * TODO(content): the scans. Until they come the frame shows the kit's hatched placeholder, hidden
 * from screen readers.
 */
export function Certificates({ items, labels }: CertificatesProps) {
  const [open, setOpen] = useState<number | null>(null);
  // The dialog keeps its content while it fades out
  const [shown, setShown] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const pressed = useRef<'prev' | 'next' | null>(null);

  const last = items.length - 1;
  const item = items[shown];

  const openItem = (index: number) => {
    setShown(index);
    setOpen(index);
  };

  const step = (direction: 'prev' | 'next') => {
    const to = shown + (direction === 'next' ? 1 : -1);
    if (to < 0 || to > last) return;
    pressed.current = direction;
    openItem(to);
  };

  // At either end the button just pressed is disabled and loses focus: hand it to the other one
  useEffect(() => {
    const direction = pressed.current;
    pressed.current = null;
    if (direction === 'next' && shown === last) prevRef.current?.focus();
    if (direction === 'prev' && shown === 0) nextRef.current?.focus();
  }, [shown, last]);

  if (!item) return null;

  return (
    <>
      <ItemList>
        {items.map((certificate, index) => (
          <Item
            key={certificate.num}
            num={certificate.num}
            title={certificate.name}
            meta={<span className="cx-note">{certificate.meta}</span>}
            end={
              <Button
                variant="mono"
                aria-haspopup="dialog"
                aria-label={certificate.verifyLabel}
                onClick={() => openItem(index)}
              >
                {labels.verify}
              </Button>
            }
          />
        ))}
      </ItemList>

      <Dialog open={open != null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <DialogPopup width={620}>
          <DialogHeader label={item.fileLabel} title={item.name} closeLabel={labels.close} />
          <DialogBody>
            <figure className={styles.figure}>
              <div className={styles.scan}>
                <AspectRatio ratio={1.414} label="A4" aria-hidden="true" className={styles.image} />
              </div>
              <figcaption className={styles.caption}>
                <span className="cx-note">{item.caption}</span>
                <span className="cx-cap">{item.year}</span>
              </figcaption>
            </figure>
          </DialogBody>
          <DialogFooter className={styles.foot}>
            <ButtonGroup aria-label={labels.others}>
              <Button
                ref={prevRef}
                variant="secondary"
                disabled={shown === 0}
                onClick={() => step('prev')}
              >
                <ArrowLeftIcon />
                {labels.prev}
              </Button>
              <Button
                ref={nextRef}
                variant="secondary"
                disabled={shown === last}
                onClick={() => step('next')}
              >
                {labels.next}
                <ArrowRightIcon />
              </Button>
            </ButtonGroup>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({ variant: 'primary' })}
              >
                {labels.online}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </>
  );
}
