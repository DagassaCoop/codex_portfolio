'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { Link } from '@/shared/i18n';
import { Button, buttonClassName } from '@/shared/ui/button';
import { ButtonGroup } from '@/shared/ui/button-group';
import { Dialog, DialogBody, DialogFooter, DialogHeader, DialogPopup } from '@/shared/ui/dialog';
import { ArrowLeftIcon, ArrowRightIcon } from '@/shared/ui/icons';

import styles from './CityFiles.module.css';

/** A city's file, rendered on the server */
export type CityFileData = {
  /** The dialog's head: "Loc. I · Kharkiv · 49.99° N · 36.23° E", the country */
  label: string;
  title: string;
  /** The dialog's body (`CityFile`) */
  body: ReactNode;
};

type CityFilesProps = {
  /** In path order */
  files: CityFileData[];
  labels: {
    close: string;
    others: string;
    start: string;
    now: string;
    allProjects: string;
  };
  /** The map and the panels, with the notes that open the files */
  children: ReactNode;
};

const OpenFile = createContext<(index: number) => void>(() => {});

/** Opens a city's file by its index in path order (for the notes) */
export function useOpenCityFile() {
  return useContext(OpenFile);
}

/**
 * The city files of My Path (About page design): wraps the map (desktops) and the country panels
 * (tablets and phones), whose notes open a file with `useOpenCityFile`. The file is a kit Dialog
 * with Prev / Next to the neighbouring countries ("Start" / "Now" at the ends) and "All projects".
 * Esc or the scrim close it; focus returns to the note.
 */
export function CityFiles({ files, labels, children }: CityFilesProps) {
  const [open, setOpen] = useState<number | null>(null);
  // The dialog keeps its content while it fades out
  const [shown, setShown] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const pressed = useRef<'prev' | 'next' | null>(null);

  const last = files.length - 1;
  const file = files[shown]!;

  const openFile = (index: number) => {
    setShown(index);
    setOpen(index);
  };

  const step = (direction: 'prev' | 'next') => {
    const to = shown + (direction === 'next' ? 1 : -1);
    if (to < 0 || to > last) return;
    pressed.current = direction;
    openFile(to);
  };

  // At either end the button just pressed is disabled and loses focus: hand it to the other one
  useEffect(() => {
    const direction = pressed.current;
    pressed.current = null;
    if (direction === 'next' && shown === last) prevRef.current?.focus();
    if (direction === 'prev' && shown === 0) nextRef.current?.focus();
  }, [shown, last]);

  return (
    <OpenFile.Provider value={openFile}>
      {children}

      <Dialog open={open != null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <DialogPopup width={620}>
          <DialogHeader label={file.label} title={file.title} closeLabel={labels.close} />
          <DialogBody>{file.body}</DialogBody>
          <DialogFooter className={styles.foot}>
            <ButtonGroup aria-label={labels.others}>
              <Button
                ref={prevRef}
                variant="secondary"
                disabled={shown === 0}
                onClick={() => step('prev')}
              >
                <ArrowLeftIcon />
                {shown === 0 ? labels.start : files[shown - 1]!.title}
              </Button>
              <Button
                ref={nextRef}
                variant="secondary"
                disabled={shown === last}
                onClick={() => step('next')}
              >
                {shown === last ? labels.now : files[shown + 1]!.title}
                <ArrowRightIcon />
              </Button>
            </ButtonGroup>
            <Link href="/projects" className={buttonClassName({ variant: 'link' })}>
              {labels.allProjects}
              <ArrowRightIcon />
            </Link>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </OpenFile.Provider>
  );
}
