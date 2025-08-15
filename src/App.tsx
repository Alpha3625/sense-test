import './App.scss';
import PlurIcon from "./assets/plug.svg?react";
import Button from './components/button/Button';

export default function App() {
  const variants = ["primary", "secondary", "danger"] as const;
  const sizes = ["l", "m", "s"] as const;

  return (
    <>
      <div className="App">
        <table className="table">
          <thead>
            <tr>
              <th></th>
              {variants.map(v => (
                <th key={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map(size => (
              <tr key={size}>
                <td>{size.toUpperCase()}</td>
                {variants.map(variant => (
                  <td key={variant}>
                    <Button
                      variant={variant}
                      size={size}
                      iconLeft={<PlurIcon />}
                      iconRight={<PlurIcon />}
                    >
                      Button
                    </Button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="App-test">
        <Button
          variant={'primary'}
          size={'m'}
          iconLeft={<PlurIcon />}
          iconRight={<PlurIcon />}
        >
          Button
        </Button>

        <Button
          variant={'primary'}
          size={'m'}
          iconLeft={<PlurIcon />}
          iconRight={<PlurIcon />}
          disabled
        >
          Button
        </Button>
      </div>
    </>
  );
}
