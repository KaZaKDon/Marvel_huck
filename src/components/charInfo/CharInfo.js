import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { charShape } from '../../utils/charShape';
import './charInfo.scss';
import setContent from '../../utils/setContent';
import useMarvelService from '../../services/MarvelService';
//import { data } from 'react-router-dom';


const CharInfo = ({ charId }) => {
    const [char, setChar] = useState(null);

    // eslint-disable-next-line no-unused-vars
    const {loading, error, getCharacter, clearError, process, setProcess} = useMarvelService();

useEffect(() => {
    if (!charId) return;

    clearError();
    getCharacter(charId)
        .then((charData) => {
            setChar(charData);
        })
        .then(() => setProcess('confirmed'))

}, [charId, clearError, getCharacter, setProcess]); // эффект зависит от charId
    


    return (
        <div className="char__info">
            {setContent(process, View, char)}
        </div>
    );
};

const View = ({ data }) => {
    const { name, description, thumbnail, homepage, wiki, comics, imageAvailable } = data;

    const descr = description
        ? description.length > 150
            ? description.slice(0, 150) + '...'
            : description
        : 'Полное описание персонажа при переходе по ссылке';

    const imgStyle = {
        width: 150,
        height: 150,
        objectFit: imageAvailable ? 'cover' : 'contain'
    };

    return (
        <>
            <div className="char__basics">
                <img src={thumbnail} alt={name} style={imgStyle} />
                <div>
                    <div className="char__info-name">{name}</div>
                    <div className="char__btns">
                        <a href={homepage} className="button button__main">
                            <div className="inner">homepage</div>
                        </a>
                        <a href={wiki} className="button button__secondary">
                            <div className="inner">Wiki</div>
                        </a>
                    </div>
                </div>
            </div>
            <div className="char__descr">{descr}</div>
            <div className="char__comics">Comics:</div>
            <ul className="char__comics-list">
                {comics.length > 0
                    ? comics.map((item, i) => (
                        <li key={i} className="char__comics-item">
                            {item.name}
                        </li>
                    ))
                    : 'Нет ни одного комикса с участием данного персонажа'}
            </ul>
        </>
    );
};

View.propTypes = {
    char: charShape
};

CharInfo.propTypes = {
    charId: PropTypes.number
};

export default CharInfo;