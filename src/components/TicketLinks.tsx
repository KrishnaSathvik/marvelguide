const FANDANGO = "https://www.fandango.com/avengersdoomsday";
const AMC = "https://www.amctheatres.com/movies/avengers-doomsday-70533";
const CINEMARK = "https://www.cinemark.com/movies/avengers-doomsday";

/** Ticket sellers on the home page. Names only, in each chain's color. */
export function TicketLinks() {
  return (
    <>
      <a className="btn ticket fandango" href={FANDANGO} target="_blank" rel="noopener noreferrer">
        Fandango
      </a>
      <a className="btn ticket amc" href={AMC} target="_blank" rel="noopener noreferrer">
        AMC
      </a>
      <a className="btn ticket cinemark" href={CINEMARK} target="_blank" rel="noopener noreferrer">
        Cinemark
      </a>
    </>
  );
}
