import { clsx } from 'clsx';
import { useState, useRef } from 'react';
import {
  defaultArticleState,
  fontFamilyOptions,
  fontSizeOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { OptionType, ArticleStateType } from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  draftSettings: ArticleStateType;
  onApply: (draftSettings: ArticleStateType) => void;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps): React.JSX.Element => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const [draftSettings, setDraftSettings] = useState<ArticleStateType>(
    props.draftSettings
  );

  const handleClick = (): void => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const updateDraftSettings = (key: keyof ArticleStateType, value: OptionType): void => {
    setDraftSettings({
      ...draftSettings,
      [key]: value,
    });
  };

  const handleReset = (): void => {
    setDraftSettings(defaultArticleState);
    props.onApply(defaultArticleState);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    props.onApply(draftSettings);
    e.preventDefault();
  };

  const boxRef = useRef<HTMLDivElement>(null);
  useOutsideClickClose({
    isOpen: isSidebarOpen,
    rootRef: boxRef,
    onChange: setIsSidebarOpen,
  });

  return (
    <div ref={boxRef}>
      <ArrowButton isOpen={isSidebarOpen} onClick={handleClick} />
      <aside
        className={clsx(styles.container, { [styles.container_open]: isSidebarOpen })}
      >
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.topContainer}>
            <Text size={31} weight={800} uppercase={true}>
              Задайте параметры
            </Text>
          </div>
          <div className={styles.middleContainer}>
            <Select
              title={'Шрифт'}
              options={fontFamilyOptions}
              selected={draftSettings.fontFamilyOption}
              onChange={(value) => updateDraftSettings('fontFamilyOption', value)}
            />
            <RadioGroup
              title={'Размер шрифта'}
              options={fontSizeOptions}
              selected={draftSettings.fontSizeOption}
              onChange={(value) => updateDraftSettings('fontSizeOption', value)}
              name={'FontSize'}
            />
            <Select
              title={'Цвет шрифта'}
              options={fontColors}
              selected={draftSettings.fontColor}
              onChange={(value) => updateDraftSettings('fontColor', value)}
            />
            <Separator />
            <Select
              title={'Цвет фона'}
              options={backgroundColors}
              selected={draftSettings.backgroundColor}
              onChange={(value) => updateDraftSettings('backgroundColor', value)}
            />
            <Select
              title={'Ширина контента'}
              options={contentWidthArr}
              selected={draftSettings.contentWidth}
              onChange={(value) => updateDraftSettings('contentWidth', value)}
            />
          </div>
          <div className={styles.bottomContainer}>
            <Button
              title="Сбросить"
              htmlType="reset"
              type="clear"
              onClick={handleReset}
            />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
