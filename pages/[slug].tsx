import { SHORTIO_HOST } from '../utils/constants';

export default function Redirect() {
  return null;
}

export async function getServerSideProps({ params: { slug } }) {
  return {
    redirect: {
      destination: `${SHORTIO_HOST}${slug}`,
      permanent: false,
    },
  };
}
