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
  state: ArticleStateType;
  onApply: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [state, setState] = useState<ArticleStateType>(props.state);

  const handleClick = (): void => {
    setIsOpen(!isOpen);
  };

  const handleFontFamilyChange = (option: OptionType): void => {
    setState({
      ...state,
      fontFamilyOption: option,
    });
  };

  const handleFontSizeChange = (option: OptionType): void => {
    setState({
      ...state,
      fontSizeOption: option,
    });
  };

  const handleFontColorChange = (option: OptionType): void => {
    setState({
      ...state,
      fontColor: option,
    });
  };

  const handleBackgroundColorChange = (option: OptionType): void => {
    setState({
      ...state,
      backgroundColor: option,
    });
  };

  const handleContentWidthChange = (option: OptionType): void => {
    setState({
      ...state,
      contentWidth: option,
    });
  };

  const handleReset = (): void => {
    setState(defaultArticleState);
    props.onApply(state);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    props.onApply(state);
    e.preventDefault();
  };

  const boxRef = useRef<HTMLDivElement>(null);
  useOutsideClickClose({ isOpen: isOpen, rootRef: boxRef, onChange: setIsOpen });

  return (
    <div ref={boxRef}>
      <ArrowButton isOpen={isOpen} onClick={handleClick} />
      <aside className={clsx(styles.container, { [styles.container_open]: isOpen })}>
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
              selected={state.fontFamilyOption}
              onChange={handleFontFamilyChange}
            />
            <RadioGroup
              title={'Размер шрифта'}
              options={fontSizeOptions}
              selected={state.fontSizeOption}
              onChange={handleFontSizeChange}
              name={'FontSize'}
            />
            <Select
              title={'Цвет шрифта'}
              options={fontColors}
              selected={state.fontColor}
              onChange={handleFontColorChange}
            />
            <Separator />
            <Select
              title={'Цвет фона'}
              options={backgroundColors}
              selected={state.backgroundColor}
              onChange={handleBackgroundColorChange}
            />
            <Select
              title={'Ширина контента'}
              options={contentWidthArr}
              selected={state.contentWidth}
              onChange={handleContentWidthChange}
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
