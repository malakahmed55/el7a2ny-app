export const Skel = ({ h = 16, w = '100%', r = 8, style }) => <div className="skel" style={{ height: h, width: w, borderRadius: r, ...style }} />
export const SkelCard = () => (
  <div className="card"><Skel h={18} w="55%" /><Skel h={12} w="80%" style={{ marginTop: 10 }} /><Skel h={12} w="40%" style={{ marginTop: 8 }} /></div>
)
